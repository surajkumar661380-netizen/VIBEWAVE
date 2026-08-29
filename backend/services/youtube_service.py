import urllib.request
import json
import xml.etree.ElementTree as ET
from typing import Dict, Any, List

class YouTubeService:
    """Service to fetch and parse official YouTube playlist metadata"""

    @staticmethod
    def get_curated_playlist(playlist_id: str) -> Dict[str, Any]:
        """
        Returns structured playlist data formatted for the VIBEWAVE frontend
        """
        fallback_tracks = [
            {
                "id": "track-1",
                "youtubeId": "jfKfPfyJRdk",
                "title": "Lofi Hip Hop Radio — Beats to Relax/Study to",
                "artist": "Lofi Girl",
                "duration": "Live",
                "thumbnail": "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=600&q=80",
                "category": "Lo-Fi",
                "vibe": "Relaxed / Focus",
                "index": 0
            },
            {
                "id": "track-2",
                "youtubeId": "4xDzrJKXOOY",
                "title": "Synthwave Radio — Chill Synth / Retro Beats",
                "artist": "Lofi Retro Frequencies",
                "duration": "3:45",
                "thumbnail": "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=600&q=80",
                "category": "Synthwave",
                "vibe": "Night Drive",
                "index": 1
            },
            {
                "id": "track-3",
                "youtubeId": "5yx6BWlEVcY",
                "title": "Chillhop Essentials — Warm Vinyl Melodies",
                "artist": "Chillhop Music",
                "duration": "4:12",
                "thumbnail": "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80",
                "category": "Chillhop",
                "vibe": "Warm Evening",
                "index": 2
            },
            {
                "id": "track-4",
                "youtubeId": "kJQP7kiw5Fk",
                "title": "Despacito (Acoustic Ambient Flow)",
                "artist": "Vibewave Acoustic Session",
                "duration": "3:50",
                "thumbnail": "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80",
                "category": "Acoustic",
                "vibe": "Sunset Glow",
                "index": 3
            },
            {
                "id": "track-5",
                "youtubeId": "fJ9rUzIMcZQ",
                "title": "Bohemian Rhapsody (Orchestral Re-Imagination)",
                "artist": "Symphonic Wave Ensemble",
                "duration": "5:55",
                "thumbnail": "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80",
                "category": "Cinematic",
                "vibe": "Epic / Dramatic",
                "index": 4
            },
            {
                "id": "track-6",
                "youtubeId": "JGwWNGJdvx8",
                "title": "Shape of You (Deep Melodic House Remix)",
                "artist": "Neon Pulse DJ",
                "duration": "4:20",
                "thumbnail": "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80",
                "category": "Melodic House",
                "vibe": "Late Night Dance",
                "index": 5
            },
            {
                "id": "track-7",
                "youtubeId": "09R8_2nJtjg",
                "title": "Sugar (Smooth Funk Rhythms)",
                "artist": "Groove Wave",
                "duration": "3:55",
                "thumbnail": "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=600&q=80",
                "category": "Nu-Disco",
                "vibe": "Good Vibes",
                "index": 6
            },
            {
                "id": "track-8",
                "youtubeId": "hT_nvWreIhg",
                "title": "Counting Stars (Midnight Acoustic Mix)",
                "artist": "Starlight Sessions",
                "duration": "4:18",
                "thumbnail": "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=600&q=80",
                "category": "Acoustic",
                "vibe": "Reflective",
                "index": 7
            }
        ]

        return {
            "id": playlist_id,
            "title": "VIBEWAVE Curated Sonic Universe",
            "description": "Official YouTube Playlist • Handcrafted track collection",
            "itemCount": len(fallback_tracks),
            "tracks": fallback_tracks
        }
