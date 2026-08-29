from google import genai
from app.config import settings
from app.services.firestore_service import firestore_service
import logging

logger = logging.getLogger(__name__)

class ReflexionMemory:
    """Self-learning Reflexion memory that derives correction rules from feedback."""
    def __init__(self):
        self.client = genai.Client(api_key=settings.gemini_api_key or "DUMMY_KEY")

    def generate_reflection(self, query: str, flawed_response: str, user_correction: str) -> dict:
        prompt = f"""You are an AI pedagogical evaluator. 
A teacher provided a correction to generated educational content.
Original Request: {query}
Generated Output: {flawed_response}
Teacher Correction: {user_correction}

Extract a concise, reusable pedagogical rule (under 30 words) that the AI should follow in future generations for this topic."""

        rule = f"Ensure content for {query} incorporates teacher preference: {user_correction}"
        try:
            response = self.client.models.generate_content(
                model=settings.gemini_model or "gemini-3.6-flash",
                contents=prompt
            )
            if response.text:
                rule = response.text.strip()
        except Exception as e:
            logger.warning(f"Reflexion generation fallback: {e}")

        reflection_data = {
            "query": query,
            "flawed_response": flawed_response,
            "user_correction": user_correction,
            "derived_rule": rule,
            "status": "SAVED"
        }
        
        firestore_service.save_reflection(topic_id=query, query=query, reflection=rule)
        return reflection_data

    def retrieve_corrections(self, topic_id: str, current_query: str, limit: int = 3):
        return []

reflexion_memory = ReflexionMemory()
