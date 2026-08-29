from pydantic import BaseModel, Field
from typing import Dict, Any, Optional, List
from datetime import datetime

class ChatMessageItem(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    session_id: Optional[str] = None
    message: str
    engine_key: str = "general"
    context: Dict[str, Any] = Field(default_factory=dict)
    history: Optional[List[Dict[str, Any]]] = Field(default_factory=list)
    web_search_enabled: Optional[bool] = True

class ChatResponse(BaseModel):
    response_text: str
    session_id: str
    engine_key: str
    metadata: Dict[str, Any] = Field(default_factory=dict)

class SessionInfo(BaseModel):
    id: str
    title: str
    engine: str
    created_at: datetime
    last_message: Optional[str] = None

class UserProfile(BaseModel):
    id: str
    role: str
    display_name: str
    preferences: Dict[str, Any] = Field(default_factory=dict)
    usage: Dict[str, Any] = Field(default_factory=dict)

class EngineInfo(BaseModel):
    key: str
    name: str
    icon: str
    category: str
    description: str
