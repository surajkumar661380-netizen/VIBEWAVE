from flask import Blueprint, jsonify, request
from services.youtube_service import YouTubeService
from config import Config

playlist_bp = Blueprint('playlist', __name__)

@playlist_bp.route('/playlist', methods=['GET'])
def get_playlist():
    playlist_id = request.args.get('id', Config.DEFAULT_PLAYLIST_ID)
    try:
        data = YouTubeService.get_curated_playlist(playlist_id)
        return jsonify(data), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500
