from flask import Flask
from flask_cors import CORS
from config import Config
from routes.health import health_bp
from routes.playlist import playlist_bp

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # Enable CORS for frontend integration
    CORS(app, resources={r"/api/*": {"origins": Config.CORS_ORIGINS}})

    # Register API Blueprints
    app.register_blueprint(health_bp, url_prefix='/api')
    app.register_blueprint(playlist_bp, url_prefix='/api')

    return app

app = create_app()

if __name__ == '__main__':
    print(f"🚀 VIBEWAVE Flask Backend running on http://127.0.0.1:{Config.PORT}")
    app.run(host='0.0.0.0', port=Config.PORT, debug=Config.DEBUG)
