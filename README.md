# 🎵 VIBEWAVE — Premium Personal Music Platform

> **"YOUR MUSIC. YOUR VIBE."**  
> A cinematic, luxury music space powered by the official YouTube IFrame API, glassmorphic UI, dynamic themes, and a modular architecture.

---

## 🌟 1. Project Overview

**VIBEWAVE** is a modern personal music hub designed to showcase and stream your favorite YouTube playlists with studio-grade elegance. Built with a full-stack architecture, it features a glassmorphic music player, interactive playlist navigation, responsive mobile layouts, a floating mini-player, and a single centralized configuration file (`siteConfig.ts`) that controls all text, themes, playlists, and imagery.

---

## ✨ 2. Key Features

- **Official YouTube IFrame Player**: Stream songs legally and reliably using YouTube's official player API with zero scraping or audio extraction.
- **Cinematic Visual Identity**: Personalized full-screen background photo with dark gradients, ambient neon glows, and frosted glass cards.
- **Studio Transport Deck**:
  - Play / Pause / Next / Previous controls
  - Real-time progress scrubber with timestamp display
  - Volume slider and one-click mute toggle
  - Shuffle and Repeat / Loop playback modes
  - Fullscreen immersive mode
  - Animated audio spectrum equalizer synced with playback
- **Interactive Playlist**:
  - Live search by song title, artist, or vibe
  - Categorized mood filters (Lo-Fi, Synthwave, Chillhop, Acoustic, Cinematic, House, Nu-Disco)
  - Active playing track highlight with live equalizer bars
- **Floating Mini Player**: Automatically appears when scrolling away from the main player with essential controls.
- **Personalized "About The Vibe" Section**: Highlights your musical philosophy, listening gear, daily rotation stats, and social links.
- **Centralized Theme Engine**: Dark luxury default with instant Light mode toggle and custom color palette presets (Amber Gold, Cyberpunk Neon, Emerald Sanctuary, Violet Dream, Sunset Crimson).

---

## 🛠️ 3. Technology Stack

- **Frontend**: React 19 / Vite + TypeScript + Tailwind CSS
- **Animations & Icons**: Lucide React + Tailwind Utility Animations
- **Backend (Node / Express)**: TypeScript full-stack server running on port 3000 with `/api/health`, `/api/config`, `/api/playlist`
- **Backend (Python / Flask)**: Standalone modular Flask REST API in `/backend` with Flask-CORS
- **Streaming Provider**: Official YouTube IFrame Player API

---

## 📂 4. Folder Structure

```text
vibewave/
├── backend/                        # Standalone Python Flask API
│   ├── app.py                      # Flask Application Entry Point
│   ├── config.py                   # Flask Environment Configuration
│   ├── routes/
│   │   ├── health.py               # Health & Config endpoints
│   │   └── playlist.py             # Playlist endpoints
│   ├── services/
│   │   └── youtube_service.py      # YouTube data parser & metadata
│   ├── requirements.txt            # Python dependencies
│   └── .env.example                # Python environment template
│
├── public/
│   └── images/
│       └── profile.jpg             # Replaceable Personal Identity Photo
│
├── src/
│   ├── components/
│   │   ├── Navbar.tsx              # Top navigation & theme switcher
│   │   ├── Hero.tsx                # Cinematic landing section
│   │   ├── MusicPlayer.tsx         # Studio player deck & controls
│   │   ├── YouTubePlayer.tsx       # Official YouTube IFrame integration
│   │   ├── Playlist.tsx            # Searchable playlist panel
│   │   ├── SongCard.tsx            # Track item with equalizer
│   │   ├── MiniPlayer.tsx          # Floating bottom bar on scroll
│   │   ├── About.tsx               # Personal story & philosophy
│   │   ├── Footer.tsx              # Disclaimer, quotes, links
│   │   └── ThemeCustomizerModal.tsx # Live color customizer
│   │
│   ├── config/
│   │   └── siteConfig.ts           # ⚡ CENTRAL CONFIGURATION FILE
│   │
│   ├── context/
│   │   └── MusicContext.tsx        # Global music state & player registry
│   │
│   ├── lib/
│   │   └── api.ts                  # API client with offline fallback
│   │
│   ├── types.ts                    # TypeScript types & YouTube declarations
│   ├── App.tsx                     # Main page orchestrator
│   ├── main.tsx                    # React DOM entry point
│   └── index.css                   # Tailwind styles & theme definitions
│
├── server.ts                       # Express + Vite live fullstack server
├── metadata.json                   # AI Studio Applet Metadata
├── package.json                    # Node dependencies & scripts
└── tsconfig.json                   # TypeScript configuration
```

---

## 🚀 5. How to Install & Run Locally

### Option A: Node.js Full-Stack (Default)

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Open in your browser
http://localhost:3000
```

### Option B: Standalone Flask Backend

```bash
# 1. Navigate to backend directory
cd backend

# 2. Install Python dependencies
pip install -r requirements.txt

# 3. Start the Flask server
python app.py

# Backend will run on http://127.0.0.1:5000
```

---

## ⚙️ 6. How to Customize Everything in One Place

All website data, images, playlists, and colors are defined in **`src/config/siteConfig.ts`**.

### How to Change the YouTube Playlist
Open `src/config/siteConfig.ts` and update:
```typescript
export const siteConfig = {
  // Replace with your YouTube Playlist ID:
  youtubePlaylistId: "YOUR_PLAYLIST_ID_HERE",
  youtubePlaylistUrl: "https://youtube.com/playlist?list=YOUR_PLAYLIST_ID_HERE",
};
```

### How to Replace Your Personal Photo
1. Save your photo as **`public/images/profile.jpg`** (or `.png`/`.webp`).
2. Alternatively, specify any image path or URL in `src/config/siteConfig.ts`:
```typescript
export const siteConfig = {
  profileImage: "/images/profile.jpg",
  // Or remote URL:
  // profileImage: "https://your-domain.com/photo.jpg",
};
```

### How to Change the Color Theme
In `src/config/siteConfig.ts`:
```typescript
theme: {
  primary: "#f59e0b",         // Primary Gold / Amber
  primaryHover: "#d97706",
  secondary: "#ec4899",       // Neon Rose / Magenta
  accent: "#6366f1",          // Indigo
  backgroundDark: "#09090b",  // Background Canvas
  backgroundLight: "#fafafa",
  glassOpacity: 0.18,
  blurStrength: "20px",
  borderRadius: "16px",
}
```

### How to Edit About Me & Bio
In `src/config/siteConfig.ts`:
```typescript
about: {
  heading: "ABOUT THE VIBE",
  subheading: "A Sanctuary Built Around Sound",
  bio: "This is my personal music space — a place where I keep the songs, moods and sounds I love.",
  extendedBio: "Music is more than background noise; it is an emotional architecture...",
  favoriteGenres: ["Cinematic Electronic", "Synthwave", "Lo-Fi Beats"],
  musicPhilosophy: "Soundtracks for moments that words cannot describe.",
}
```

---

## 🔒 7. Environment Variables

Create a `.env` file in the root directory (or in `backend/.env` for Flask):

```env
# Node / Vite
PORT=3000
NODE_ENV=development

# Flask (in backend/)
PORT=5000
DEBUG=True
YOUTUBE_PLAYLIST_ID=PL3ZQow2MhFvgv-40VFJqgqhkJGIbHJ-1q
CORS_ORIGINS=*
```

---

## 🚢 8. Production Build & Deployment

```bash
# Build the production bundle
npm run build

# Start production server
npm start
```

---

## 📜 9. License & Attribution

This website is designed for personal music curation and portfolio presentation. Music audio and video playback are powered solely by the official **YouTube IFrame Player API** in compliance with YouTube terms of service.
