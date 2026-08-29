from pydantic_settings import BaseSettings
from pydantic import Field
from pathlib import Path

class Settings(BaseSettings):
    app_name: str = "nesa-edu-agent"
    google_cloud_project: str = "inbound-source-485217-q8"
    gemini_api_key: str = Field(default="", alias="GEMINI_API_KEY")
    gemini_model: str = "gemini-3.6-flash"
    firestore_database: str = "(default)"
    cors_origins: str = "http://localhost:3000,http://localhost:5173"
    skip_auth: bool = True

    class Config:
        env_file = str(Path(__file__).resolve().parent.parent / ".env")
        env_file_encoding = "utf-8"
        populate_by_name = True

settings = Settings()
