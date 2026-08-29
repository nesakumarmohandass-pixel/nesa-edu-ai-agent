import uuid
from datetime import datetime
from app.config import settings
import logging

logger = logging.getLogger(__name__)

# In-memory storage fallback for local dev
_local_memory = {
    "users": {},
    "sessions": {},
    "messages": {},
    "feedback": [],
    "reflections": []
}

class FirestoreService:
    def __init__(self):
        self.db = None
        try:
            from google.cloud import firestore
            self.firestore = firestore
            if settings.google_cloud_project:
                self.db = firestore.Client(project=settings.google_cloud_project, database=settings.firestore_database)
        except Exception as e:
            logger.info(f"Firestore initialized in local memory mode: {e}")
            self.db = None

    def get_or_create_user(self, user_id, user_data):
        if self.db:
            try:
                user_ref = self.db.collection('users').document(user_id)
                doc = user_ref.get()
                if doc.exists:
                    return doc.to_dict()
                user_ref.set(user_data)
                return user_data
            except Exception as e:
                logger.warning(f"Firestore get_or_create_user fallback: {e}")
        _local_memory["users"][user_id] = user_data
        return user_data

    def save_chat_message(self, session_id, user_id, role, content, engine_key):
        if self.db:
            try:
                msg_ref = self.db.collection('sessions').document(session_id).collection('messages').document()
                msg_ref.set({
                    'user_id': user_id,
                    'role': role,
                    'content': content,
                    'engine_key': engine_key,
                    'timestamp': self.firestore.SERVER_TIMESTAMP
                })
                session_ref = self.db.collection('sessions').document(session_id)
                if role == 'user':
                    session_ref.set({
                        'user_id': user_id,
                        'last_message': content[:100],
                        'updated_at': self.firestore.SERVER_TIMESTAMP,
                        'engine': engine_key
                    }, merge=True)
                return
            except Exception as e:
                logger.warning(f"Firestore save_chat_message fallback: {e}")
        
        if session_id not in _local_memory["messages"]:
            _local_memory["messages"][session_id] = []
        _local_memory["messages"][session_id].append({
            'user_id': user_id,
            'role': role,
            'content': content,
            'engine_key': engine_key,
            'timestamp': datetime.utcnow().isoformat()
        })

    def get_session_history(self, session_id, limit=50):
        if self.db:
            try:
                messages_ref = self.db.collection('sessions').document(session_id).collection('messages')
                query = messages_ref.order_by('timestamp').limit(limit)
                return [doc.to_dict() for doc in query.stream()]
            except Exception as e:
                logger.warning(f"Firestore get_session_history fallback: {e}")
        return _local_memory["messages"].get(session_id, [])[:limit]

    def list_user_sessions(self, user_id, limit=20):
        if self.db:
            try:
                sessions_ref = self.db.collection('sessions')
                query = sessions_ref.where('user_id', '==', user_id).order_by('updated_at', direction=self.firestore.Query.DESCENDING).limit(limit)
                return [doc.to_dict() for doc in query.stream()]
            except Exception as e:
                logger.warning(f"Firestore list_user_sessions fallback: {e}")
        return []

    def update_teacher_profile(self, teacher_id, updates):
        if self.db:
            try:
                ref = self.db.collection('users').document(teacher_id)
                ref.set(updates, merge=True)
                return
            except Exception as e:
                logger.warning(f"Firestore update_teacher_profile fallback: {e}")
        if teacher_id not in _local_memory["users"]:
            _local_memory["users"][teacher_id] = {}
        _local_memory["users"][teacher_id].update(updates)

    def get_teacher_profile(self, teacher_id):
        if self.db:
            try:
                ref = self.db.collection('users').document(teacher_id)
                doc = ref.get()
                return doc.to_dict() if doc.exists else {}
            except Exception as e:
                logger.warning(f"Firestore get_teacher_profile fallback: {e}")
        return _local_memory["users"].get(teacher_id, {})

    def save_feedback(self, user_id, session_id, feedback_type, data):
        if self.db:
            try:
                ref = self.db.collection('feedback').document()
                ref.set({
                    'user_id': user_id,
                    'session_id': session_id,
                    'type': feedback_type,
                    'data': data,
                    'timestamp': self.firestore.SERVER_TIMESTAMP
                })
                return
            except Exception as e:
                logger.warning(f"Firestore save_feedback fallback: {e}")
        _local_memory["feedback"].append({
            'user_id': user_id,
            'session_id': session_id,
            'type': feedback_type,
            'data': data,
            'timestamp': datetime.utcnow().isoformat()
        })

    def save_reflection(self, topic_id, query, reflection, embedding=None):
        if self.db:
            try:
                ref = self.db.collection('reflections').document()
                ref.set({
                    'topic_id': topic_id,
                    'query': query,
                    'reflection': reflection,
                    'timestamp': self.firestore.SERVER_TIMESTAMP
                })
                return
            except Exception as e:
                logger.warning(f"Firestore save_reflection fallback: {e}")
        _local_memory["reflections"].append({
            'topic_id': topic_id,
            'query': query,
            'reflection': reflection,
            'timestamp': datetime.utcnow().isoformat()
        })

firestore_service = FirestoreService()
