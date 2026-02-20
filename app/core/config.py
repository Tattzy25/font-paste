from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "Tattoo Font Generator"
    API_V1_STR: str = "/api/v1"
    
    # Image Generation Config
    DEFAULT_FONT_SIZE: int = 100
    MAX_FONT_SIZE: int = 500
    MIN_FONT_SIZE: int = 20
    
    FONTS_DIR: str = "fonts"
    
    class Config:
        case_sensitive = True

settings = Settings()
