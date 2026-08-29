import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    """Central configuration for VIBEWAVE backend"""
    APP_NAME = os.getenv("APP_NAME", "VIBEWAVE")
    PORT = int(os.getenv("PORT", 5000))
    DEBUG = os.getenv("DEBUG", "False").lower() in ("true", "1", "t")
    
    # YouTube Configuration
    DEFAULT_PLAYLIST_ID = os.getenv("YOUTUBE_PLAYLIST_ID", "PL3ZQow2MhFvgv-40VFJqgqhkJGIbHJ-1q")
    YOUTUBE_API_KEY = os.getenv("YOUTUBE_API_KEY", "")

    # CORS settings
    CORS_ORIGINS = os.getenv("CORS_ORIGINS", "*")
