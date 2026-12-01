from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "Instagram Fake Account Detector"
    app_version: str = "1.0.0"
    database_url: str = "sqlite:///./predictions.db"
    model_dir: str = "ml/saved_model"
    cors_origins: str = "http://localhost:5173,http://localhost:3000,https://fakeguard-frontend-23rz.onrender.com"
    jwt_secret: str = "fallback-secret-change-me"
    jwt_algorithm: str = "HS256"
    jwt_expire_minutes: int = 1440
    # Email OTP settings
    mail_username: str = ""
    mail_password: str = ""
    mail_from: str = ""
    mail_from_name: str = "FakeGuard Team"
    mail_port: int = 587
    mail_server: str = "smtp.gmail.com"
    mail_starttls: bool = True
    mail_ssl_tls: bool = False
    mail_use_credentials: bool = True
    mail_validate_certs: bool = True
    otp_expire_minutes: int = 10

    @property
    def cors_origin_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]

    class Config:
        env_file = ".env"
        extra = "ignore"


settings = Settings()