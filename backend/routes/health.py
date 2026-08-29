from flask import Blueprint, jsonify
from datetime import datetime

health_bp = Blueprint('health', __name__)

@health_bp.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        "status": "healthy",
        "service": "VIBEWAVE Flask API",
        "timestamp": datetime.utcnow().isoformat() + "Z",
        "version": "1.0.0"
    }), 200

@health_bp.route('/config', methods=['GET'])
def get_config():
    return jsonify({
        "name": "VIBEWAVE",
        "tagline": "The Pulse of Sound & Atmosphere",
        "description": "My personal music space — curated moods, late night frequencies, and songs that define my journey.",
        "profileImage": "/images/profile.jpg",
        "youtubePlaylistId": "PL3ZQow2MhFvgv-40VFJqgqhkJGIbHJ-1q",
        "theme": {
            "primary": "#f59e0b",
            "secondary": "#ec4899",
            "backgroundDark": "#09090b",
            "glassOpacity": 0.18
        }
    }), 200
