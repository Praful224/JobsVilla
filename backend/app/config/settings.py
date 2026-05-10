from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "JobsVilla API"
    environment: str = "local"
    database_url: str = "postgresql+psycopg://jobsvilla:jobsvilla@localhost:5432/jobsvilla"
    jwt_secret: str = "change-me-in-production"
    jwt_algorithm: str = "HS256"
    jwt_expires_minutes: int = 60 * 24
    frontend_origin: str = "http://localhost:3000"
    telegram_bot_token: str | None = None
    telegram_channel_id: str | None = None

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")


settings = Settings()
