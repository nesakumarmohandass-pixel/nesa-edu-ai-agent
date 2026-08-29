from app.services.firestore_service import firestore_service
from app.brain.reflexion import reflexion_memory

def process_feedback(user_id, session_id, feedback_type, data):
    reward = 0.0
    if feedback_type == 'copy':
        reward = 0.8
    elif feedback_type == 'share':
        reward = 0.9
    elif feedback_type == 'rating':
        rating = data.get('rating', 3)
        reward = (rating - 3) / 2.0
    elif feedback_type == 'correction':
        reward = -0.8
        topic_id = data.get('topic_id', 'general')
        query = data.get('query', '')
        flawed = data.get('flawed_response', '')
        correction = data.get('user_correction', '')
        if query and flawed and correction:
            reflection = reflexion_memory.generate_reflection(query, flawed, correction)
            
    firestore_service.save_feedback(user_id, session_id, feedback_type, {
        "raw_data": data,
        "calculated_reward": reward
    })

    return {
        "status": "SUCCESS",
        "reward_score": reward,
        "feedback_type": feedback_type
    }
