import asyncio
from app.engines.base_engine import run_engine

async def test():
    print("Testing base_engine with GEMINI_API_KEY...")
    try:
        async for chunk in run_engine("lesson", "Create 5E lesson plan for Friction", {"board": "CBSE", "class": "8", "subject": "Science", "chapter": "Friction", "language": "English"}):
            print(chunk, end="", flush=True)
        print("\nSUCCESS!")
    except Exception as e:
        print("\nERROR CAUGHT:", type(e), e)

if __name__ == "__main__":
    asyncio.run(test())
