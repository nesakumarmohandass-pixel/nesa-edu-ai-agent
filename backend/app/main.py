from fastapi import FastAPI, Depends, HTTPException, Header
from fastapi.middleware.cors import CORSMiddleware
from sse_starlette.sse import EventSourceResponse
import json
import uuid
import logging
from app.config import settings
from app.models.api_models import ChatRequest, EngineInfo
from app.engines import list_engines
from app.engines.base_engine import run_engine
from app.auth.firebase_auth import get_current_user
from app.services.firestore_service import firestore_service
from app.brain.feedback_harvester import process_feedback

logger = logging.getLogger(__name__)

app = FastAPI(title="NESA EDU AI AGENT", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins.split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
def health_check():
    return {"status": "healthy", "app": settings.app_name, "version": "2.0.0"}

@app.get("/api/engines")
def get_engines():
    return list_engines()

@app.post("/api/chat")
async def chat(request: ChatRequest, user: dict = Depends(get_current_user)):
    session_id = request.session_id or str(uuid.uuid4())
    user_id = user.get("uid", "local_user")

    async def event_generator():
        full_response = ""
        try:
            generator = run_engine(
                engine_key=request.engine_key,
                user_message=request.message,
                context=request.context,
                history=request.history,
                web_search_enabled=request.web_search_enabled,
                teacher_profile={}
            )
            async for chunk in generator:
                if chunk:
                    full_response += chunk
                    yield {"data": json.dumps({"chunk": chunk})}
            
            firestore_service.save_chat_message(session_id, user_id, "user", request.message, request.engine_key)
            firestore_service.save_chat_message(session_id, user_id, "assistant", full_response, request.engine_key)
            
            yield {"data": json.dumps({"done": True, "session_id": session_id})}
        except Exception as e:
            logger.error(f"Chat streaming error: {e}")
            yield {"event": "error", "data": str(e)}

    return EventSourceResponse(event_generator())

@app.get("/api/sessions")
def get_sessions(user: dict = Depends(get_current_user)):
    return firestore_service.list_user_sessions(user.get("uid", "local_user"))

@app.post("/api/feedback")
def submit_feedback(data: dict, user: dict = Depends(get_current_user)):
    result = process_feedback(
        user_id=user.get("uid", "local_user"),
        session_id=data.get("session_id", "default"),
        feedback_type=data.get("type", "rating"),
        data=data
    )
    return result

@app.get("/api/profile")
def get_profile(user: dict = Depends(get_current_user)):
    return firestore_service.get_teacher_profile(user.get("uid", "local_user"))
