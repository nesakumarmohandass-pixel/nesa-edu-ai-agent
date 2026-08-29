import asyncio
from google import genai
from app.config import settings

client = genai.Client(api_key=settings.gemini_api_key)

models_to_test = ["gemini-3.6-flash", "gemini-2.0-flash", "gemini-1.5-flash", "gemini-2.5-flash"]

for m in models_to_test:
    try:
        print(f"Testing model: {m}...")
        resp = client.models.generate_content(model=m, contents="Hello! Are you online?")
        print(f"✅ SUCCESS with {m}:", resp.text[:100])
        break
    except Exception as e:
        print(f"❌ Failed with {m}:", e)
