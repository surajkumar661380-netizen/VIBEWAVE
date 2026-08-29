import { SiteConfig, Track } from '../types';

// Configuration for VIBEWAVE
// Easily change your YouTube Playlist ID and URL below:
export const siteConfig: SiteConfig = {
  name: "VIBEWAVE",
  tagline: "The Pulse of Sound & Atmosphere",
  description: "My personal music space — curated moods, late night frequencies, and songs that define my journey.",
  profileImage: "/images/profile.jpg",
  // High quality aesthetic fallback photo if local file is loading or during custom replacement
  fallbackProfileImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1400&q=85",
  
  // YouTube Playlist Configuration
  // Put your public or unlisted YouTube playlist ID here (e.g. "PL3ZQow2MhFvgv-40VFJqgqhkJGIbHJ-1q")
  youtubePlaylistId: "PL3ZQow2MhFvgv-40VFJqgqhkJGIbHJ-1q",
  youtubePlaylistUrl: "https://youtube.com/playlist?list=PL3ZQow2MhFvgv-40VFJqgqhkJGIbHJ-1q",
  
  hero: {
    titleLine1: "YOUR MUSIC.",
    titleLine2: "YOUR VIBE.",
    subtitle: "One place for the music that defines your mood.",
    primaryButtonText: "Start Listening",
    secondaryButtonText: "View Playlist",
    badgeText: "Curated Personal Playlist • 2025 Edition",
  },

  about: {
    heading: "ABOUT THE VIBE",
    subheading: "A Sanctuary Built Around Sound",
    bio: "This is my personal music space — a place where I keep the songs, moods and sounds I love. Whether I am deep in code, driving under city lights, or taking a moment to breathe, these frequencies shape my universe.",
    extendedBio: "Music is more than background noise; it is an emotional architecture. Every track in this collection has earned its place through late-night coding sessions, cross-country travels, and quiet moments of reflection.",
    favoriteGenres: ["Cinematic Electronic", "Synthwave & Retrowave", "Lo-Fi Beats", "Indie Ambient", "Nu-Disco & Melodic House", "Chillwave"],
    musicPhilosophy: "Soundtracks for moments that words cannot describe.",
    listeningHabits: "Lossless audio enthusiast, playlist architect, and constant seeker of warm basslines & dreamy reverb.",
    equipment: ["Sennheiser HD 660S", "Focusrite Scarlett Interface", "Tube Preamplifier", "Sony WH-1000XM5"],
    stats: [
      { label: "Curated Tracks", value: "35+" },
      { label: "Hours of Play", value: "2.8h" },
      { label: "Sonic Moods", value: "6" },
      { label: "Daily Rotation", value: "100%" },
    ]
  },

  socialLinks: [
    { name: "YouTube", url: "https://youtube.com/playlist?list=PL3ZQow2MhFvgv-40VFJqgqhkJGIbHJ-1q", icon: "youtube" },
    { name: "Spotify", url: "https://spotify.com", icon: "music" },
    { name: "Instagram", url: "https://instagram.com", icon: "instagram" },
    { name: "GitHub", url: "https://github.com", icon: "github" },
    { name: "Twitter", url: "https://twitter.com", icon: "twitter" },
  ],

  theme: {
    primary: "#f97316", // Electric Orange
    primaryHover: "#ea580c",
    secondary: "#3b82f6", // Midnight Blue Accent
    accent: "#f97316", // Sleek Orange
    backgroundDark: "#050505", // Deep Obsidian Black
    backgroundLight: "#fafafa",
    glassOpacity: 0.20,
    blurStrength: "24px",
    borderRadius: "24px",
  },

  footer: {
    copyright: `© ${new Date().getFullYear()} VIBEWAVE. Curated by Personal Music Space.`,
    text: "Streamed legally and officially via YouTube IFrame Player API. All artist rights reserved.",
    quote: "“Where words fail, music speaks.”",
  }
};

export const defaultCuratedTracks: Track[] = [
  {
    id: "track-1",
    youtubeId: "jfKfPfyJRdk",
    title: "Lofi Hip Hop Radio — Beats to Relax/Study to",
    artist: "Lofi Girl",
    duration: "Live Stream",
    thumbnail: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=600&q=80",
    category: "Lo-Fi",
    vibe: "Relaxed / Focus",
    index: 0,
  },
  {
    id: "track-2",
    youtubeId: "4xDzrJKXOOY",
    title: "Synthwave Radio — Chill Synth / Retro Beats",
    artist: "Lofi Retro Frequencies",
    duration: "Live Stream",
    thumbnail: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=600&q=80",
    category: "Synthwave",
    vibe: "Night Drive",
    index: 1,
  },
  {
    id: "track-3",
    youtubeId: "5yx6BWlEVcY",
    title: "Chillhop Essentials — Warm Vinyl Melodies",
    artist: "Chillhop Music",
    duration: "4:12",
    thumbnail: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80",
    category: "Chillhop",
    vibe: "Warm Evening",
    index: 2,
  },
  {
    id: "track-4",
    youtubeId: "21qNxnCS8WU",
    title: "Electronic Gems — Odyssey & Dreamwave",
    artist: "HOME / Electronic Gems",
    duration: "3:58",
    thumbnail: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80",
    category: "Chillwave",
    vibe: "Sunset Glow",
    index: 3,
  },
  {
    id: "track-5",
    youtubeId: "fEvM-OUbaKs",
    title: "Resonance — Retrowave Ambient Voyage",
    artist: "HOME",
    duration: "3:32",
    thumbnail: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80",
    category: "Retrowave",
    vibe: "Nostalgia",
    index: 4,
  },
  {
    id: "track-6",
    youtubeId: "rK422k-PkW8",
    title: "Coffee Shop Ambience & Chill Beats",
    artist: "Lofi Cafe",
    duration: "4:20",
    thumbnail: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80",
    category: "Lo-Fi",
    vibe: "Deep Focus",
    index: 5,
  },
  {
    id: "track-7",
    youtubeId: "kJQP7kiw5Fk",
    title: "Latin Acoustic Melodies (Demo Track)",
    artist: "Acoustic Sessions",
    duration: "3:55",
    thumbnail: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=600&q=80",
    category: "Acoustic",
    vibe: "Summer Breeze",
    index: 6,
  },
  {
    id: "track-8",
    youtubeId: "JGwWNGJdvx8",
    title: "Pop Anthem (Live Remix)",
    artist: "Vibewave Collective",
    duration: "4:18",
    thumbnail: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=600&q=80",
    category: "Pop",
    vibe: "Euphoric",
    index: 7,
  }
];
