# [LEVEL 0 - REFERENCE] Application configuration
# Learning objective: pydantic-settings reads typed values from .env automatically.
# Compare with PHP's config() helper or getenv() — Python enforces types at startup.
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    secret_key: str = "dev-secret-key-change-in-production"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 30
    database_url: str = "sqlite+aiosqlite:///./devtrack.db"
    cors_origins: str = "http://localhost:5173"


settings = Settings()
