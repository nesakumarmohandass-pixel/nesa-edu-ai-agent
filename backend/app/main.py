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

from fastapi.responses import HTMLResponse

@app.get("/", response_class=HTMLResponse)
def root():
    return """
    <!DOCTYPE html>
    <html>
      <head>
        <title>NESA EDU AI AGENT — Google Cloud Run API</title>
        <style>
          body { font-family: 'Segoe UI', -apple-system, sans-serif; background: #0B0F19; color: #F8FAFC; padding: 40px; text-align: center; }
          .card { max-width: 600px; margin: 40px auto; background: #111827; border: 1px solid #1E293B; border-radius: 16px; padding: 32px; box-shadow: 0 10px 30px rgba(0,0,0,0.5); }
          h1 { color: #2DD4BF; margin-bottom: 8px; font-size: 24px; }
          p { color: #94A3B8; font-size: 14px; line-height: 1.6; }
          .badge { display: inline-block; background: rgba(45, 212, 191, 0.15); color: #2DD4BF; border: 1px solid rgba(45, 212, 191, 0.3); padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: bold; margin: 12px 0; }
          .links a { display: inline-block; margin: 6px 10px; color: #38BDF8; text-decoration: none; font-weight: 600; font-size: 13.5px; }
          .links a:hover { text-decoration: underline; }
        </style>
      </head>
      <body>
        <div class="card">
          <h1>🏫 NESA EDU AI AGENT API</h1>
          <p>All Things Agentic Hackathon 2026 · Track: The Collaborative Partner</p>
          <div class="badge">🟢 Live on Google Cloud Run (us-central1) · Gemini 3.5 Flash</div>
          <p>India's First Self-Learning AI Teaching Partner with 30 Specialized Engines.</p>
          <div class="links" style="margin-top: 24px; border-top: 1px solid #1E293B; padding-top: 16px;">
            <a href="/api/health">⚡ /api/health</a>
            <a href="/api/engines">📚 /api/engines (30 Tools)</a>
            <a href="/docs">📖 /docs (Swagger API UI)</a>
          </div>
        </div>
      </body>
    </html>
    """

@app.get("/api/health")
def health_check():
    return {"status": "healthy", "app": settings.app_name, "version": "2.0.0", "engine_count": 30, "model": "gemini-3.5-flash"}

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
