import json
import logging
import asyncio
from google import genai
from google.genai import types
from app.config import settings
from app.engines.engine_prompts import get_engine

logger = logging.getLogger(__name__)

# Primary live models supported on Vertex AI & AI Studio (Gemini 3.5 / 2.5 / 2.0)
MODEL_CANDIDATES = [
    "gemini-3.5-flash",
    "gemini-3.0-flash",
    "gemini-2.5-flash",
    "gemini-2.0-flash",
]

def get_gemini_client():
    """Initializes Google GenAI Client with Vertex AI (GCP trial credits) or API key fallback."""
    try:
        # 1. Try Vertex AI with user's GCP Project (uses active ₹34,000 GCP credits)
        return genai.Client(vertexai=True, project="inbound-source-485217-q8", location="us-central1")
    except Exception as e:
        logger.warning(f"Vertex AI client init failed: {e}. Trying API Key fallback.")
        return genai.Client(api_key=settings.gemini_api_key or "DUMMY_KEY")

def synthesize_open_ai_response(user_message: str, history: list = None, context: dict = None) -> str:
    """Fallback if live network is unreachable."""
    q = user_message.strip().lower()
    
    if q in ["hi", "hello", "hey", "hii", "namaste", "vanakkam"]:
        return "Hello there! 👋 Namaste! I'm NESA, your AI teaching partner and co-pilot. How's your day going? What's on your mind today? 😊"
    elif q in ["fine", "good", "great", "ok", "doing well"]:
        return "Glad to hear that! 😊 What are you working on today? Whether you want to brainstorm ideas, plan a lesson, or explore any concept, I'm right here!"
    elif "how are you" in q:
        return "I'm doing great, thank you for asking! 😊 Ready to help you with whatever you need today. What are you curious about?"
    
    return f"""That's an interesting topic regarding **"{user_message}"**! 

At its core, understanding this concept involves connecting fundamental principles to real-world applications. Would you like me to explain it step-by-step, share examples, or build classroom activities around it?"""

async def run_engine(engine_key: str, user_message: str, context: dict, history: list = None, web_search_enabled: bool = True, teacher_profile: dict = None):
    engine = get_engine(engine_key)
    engine_name = engine["name"] if engine else "General AI Agent & Advisor"
    
    system_prompt = (
        engine["system_prompt"] if (engine and engine_key != "general") 
        else """You are NESA, a brilliant, warm, empathetic, and natural conversational AI companion and pedagogical partner for Indian educators and learners.
You speak naturally, warmly, intelligently, and engagingly like a real human expert mentor.
You remember context across conversation turns, give direct and helpful answers, and suggest creative follow-ups without being stiff or repetitive."""
    )

    # Build conversation contents including multi-turn history
    contents = []
    if history:
        for msg in history[-8:]:
            role = "user" if msg.get("role") == "user" else "model"
            contents.append(types.Content(role=role, parts=[types.Part.from_text(text=msg.get("content", ""))]))

    # Include optional context if present
    context_clean = {k: v for k, v in (context or {}).items() if v and v != "General / Cross-Disciplinary" and v != "All Indian Boards (National & State)"}
    if context_clean:
        context_str = json.dumps(context_clean, indent=2)
        current_prompt = f"[Classroom Context: {context_str}]\n\n{user_message}"
    else:
        current_prompt = user_message

    contents.append(types.Content(role="user", parts=[types.Part.from_text(text=current_prompt)]))

    client = get_gemini_client()
    
    config = types.GenerateContentConfig(
        system_instruction=system_prompt,
        temperature=0.75,
    )

    gemini_succeeded = False
    for model_name in MODEL_CANDIDATES:
        try:
            response = client.models.generate_content_stream(
                model=model_name,
                contents=contents,
                config=config,
            )
            for chunk in response:
                if chunk.text:
                    yield chunk.text
            gemini_succeeded = True
            break
        except Exception as e:
            logger.warning(f"Model {model_name} attempt failed: {e}")
            continue

    if not gemini_succeeded:
        content = synthesize_open_ai_response(
            user_message=user_message,
            history=history,
            context=context
        )
        for word in content.split(" "):
            yield word + " "
            await asyncio.sleep(0.008)
