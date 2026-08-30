import asyncio
from google import genai
from app.config import settings

client = genai.Client(api_key=settings.gemini_api_key)

# Test candidate models for Hackathon 2026
MODELS_TO_TEST = [
    "gemini-3.5-flash",
    "gemini-3.5-pro",
    "gemini-3.0-flash",
    "gemini-2.5-flash",
]

for m in MODELS_TO_TEST:
    try:
        print(f"Testing model: {m}...")
        resp = client.models.generate_content(model=m, contents="Hello! Are you online?")
        print(f"✅ SUCCESS with {m}:", resp.text[:100])
        break
    except Exception as e:
        print(f"❌ Failed with {m}:", e)
