import React, { useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Shuffle,
  Repeat,
  Maximize2,
  Minimize2,
  Radio,
  Share2,
  Sparkles,
  ExternalLink,
  Sliders,
  AlertTriangle,
} from 'lucide-react';
import { useMusic } from '../context/MusicContext';
import { YouTubePlayer } from './YouTubePlayer';
import { Playlist } from './Playlist';
import { siteConfig } from '../config/siteConfig';

export const MusicPlayer: React.FC = () => {
  const {
    currentTrack,
    isPlaying,
    isBuffering,
    playbackError,
    currentTime,
    duration,
    volume,
    isMuted,
    isShuffle,
    isRepeat,
    togglePlayPause,
    nextTrack,
    prevTrack,
    seekTo,
    setPlayerVolume,
    toggleMute,
    toggleShuffle,
    toggleRepeat,
    activePlaylistId,
    changePlaylist,
  } = useMusic();

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showPlaylistInput, setShowPlaylistInput] = useState(false);
  const [customPlaylistId, setCustomPlaylistId] = useState('');
  const [copied, setCopied] = useState(false);

  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    if (!secs || isNaN(secs) || secs < 0) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    seekTo(val);
  };

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    setPlayerVolume(val);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePlaylistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customPlaylistId.trim()) {
      let parsed = customPlaylistId.trim();
      if (parsed.includes('list=')) {
        parsed = parsed.split('list=')[1].split('&')[0];
      }
      changePlaylist(parsed);
      setShowPlaylistInput(false);
      setCustomPlaylistId('');
    }
  };

  return (
    <section id="player" className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            {playbackError ? (
              <>
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                <h2 className="text-amber-400 text-xs font-bold uppercase tracking-[0.2em]">
                  Playback Unavailable
                </h2>
              </>
            ) : isPlaying ? (
              <>
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
                <h2 className="text-zinc-400 text-xs font-bold uppercase tracking-[0.2em]">
                  Currently Playing
                </h2>
              </>
            ) : (
              <>
                <span className="w-2 h-2 rounded-full bg-zinc-600" />
                <h2 className="text-zinc-500 text-xs font-bold uppercase tracking-[0.2em]">
                  Player Ready
                </h2>
              </>
            )}
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
            {currentTrack?.title || 'Midnight City Echoes'}
          </h1>
          <p className="text-sm text-zinc-400 mt-1 max-w-lg">
            {currentTrack?.artist ? `${currentTrack.artist} — VibeWave Collection` : 'The Synth Collective — VibeWave Essentials'}
          </p>
        </div>

        {/* Action badges / tools */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setShowPlaylistInput(!showPlaylistInput)}
            className="px-3.5 py-2 rounded-2xl bg-white/5 border border-white/10 text-zinc-300 hover:text-orange-400 hover:border-orange-500/30 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Radio className="w-3.5 h-3.5 text-orange-400" />
            <span>Switch Playlist</span>
          </button>

          <button
            onClick={handleShare}
            className="px-3.5 py-2 rounded-2xl bg-white/5 border border-white/10 text-zinc-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{copied ? 'Link Copied!' : 'Share'}</span>
          </button>

          <a
            href={currentTrack?.youtubeId ? `https://www.youtube.com/watch?v=${currentTrack.youtubeId}` : siteConfig.youtubePlaylistUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-2xl bg-red-600/15 border border-red-500/30 text-red-300 hover:bg-red-600/25 text-xs font-semibold flex items-center gap-1.5 transition-all"
          >
            <span>Open on YouTube</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Playlist input form popup if triggered */}
      {showPlaylistInput && (
        <form
          onSubmit={handlePlaylistSubmit}
          className="mb-8 p-4 rounded-3xl bg-black/60 border border-orange-500/40 backdrop-blur-2xl flex flex-col sm:flex-row gap-3 items-center shadow-2xl"
        >
          <div className="flex-1 w-full">
            <label className="block text-xs font-bold text-orange-400 uppercase tracking-wider mb-1">
              Enter YouTube Playlist ID or Full Playlist URL:
            </label>
            <input
              type="text"
              value={customPlaylistId}
              onChange={(e) => setCustomPlaylistId(e.target.value)}
              placeholder="e.g. PL3ZQow2MhFvgv-40VFJqgqhkJGIbHJ-1q"
              className="w-full bg-zinc-900/90 border border-white/10 rounded-2xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
            />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto mt-2 sm:mt-5">
            <button
              type="submit"
              className="px-5 py-2.5 bg-orange-500 hover:bg-orange-400 text-black font-bold text-xs rounded-2xl shadow transition-all cursor-pointer shrink-0"
            >
              Load Playlist
            </button>
            <button
              type="button"
              onClick={() => setShowPlaylistInput(false)}
              className="px-4 py-2.5 bg-white/5 border border-white/10 text-zinc-300 text-xs rounded-2xl hover:bg-white/10 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Main Two-Column Player Deck */}
      <div
        id="player-deck-container"
        className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start ${
          isFullscreen
            ? 'fixed inset-0 z-50 bg-[#050505] p-6 overflow-y-auto'
            : ''
        }`}
      >
        {/* LEFT COLUMN: Embedded Player & Transport Controls (7 Cols on desktop) */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          {/* 1. Official YouTube IFrame Player */}
          <div className="relative group rounded-3xl overflow-hidden border border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl">
            <YouTubePlayer
              playlistId={activePlaylistId}
              initialVideoId={currentTrack?.youtubeId}
            />

            {/* Fullscreen Toggle Overlay Button */}
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="absolute top-3 right-3 z-30 p-2.5 rounded-2xl bg-black/70 hover:bg-black text-zinc-300 hover:text-white backdrop-blur-md border border-white/10 shadow-lg transition-all cursor-pointer"
              title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* 2. Glassmorphic Control Deck Card (Sleek Interface Style) */}
          <div className="bg-black/40 backdrop-blur-xl rounded-3xl border border-white/10 p-5 sm:p-7 shadow-2xl space-y-6">
            {/* Track Info Header & Badges */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                {/* Vinyl Artwork / Thumbnail with subtle spin */}
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-zinc-900 shrink-0 border border-white/10 shadow-xl">
                  <img
                    src={currentTrack?.thumbnail || siteConfig.profileImage}
                    alt={currentTrack?.title || 'Now Playing'}
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      isPlaying && !playbackError ? 'scale-110' : 'scale-100'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  {isPlaying && !playbackError && (
                    <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-orange-500 animate-ping" />
                  )}
                </div>

                {/* Song title & Artist */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    {playbackError ? (
                      <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-[10px] font-bold uppercase">
                        Restricted on Embed
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full bg-orange-500/20 border border-orange-500/30 text-orange-400 text-[10px] font-bold uppercase">
                        {isPlaying ? 'Live Now' : (currentTrack?.category || 'Curated')}
                      </span>
                    )}
                    <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-[10px] font-bold uppercase tracking-wider">
                      Official Stream
                    </span>
                    {isBuffering && (
                      <span className="text-[10px] text-orange-400 animate-pulse font-semibold">
                        Buffering...
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg sm:text-2xl font-bold text-white tracking-tight truncate">
                    {currentTrack?.title || 'Select a track to start'}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 truncate mt-0.5">
                    {currentTrack?.artist || 'The Synth Collective'} — {currentTrack?.vibe || 'VibeWave Essentials'}
                  </p>
                </div>
              </div>

              {/* Audio Wave Visualizer Bars */}
              <div className="hidden sm:flex items-end gap-1.5 h-10 px-3 py-1.5 rounded-2xl bg-zinc-900/60 border border-white/10 shrink-0">
                {[40, 75, 100, 60, 85, 45, 90, 70, 30, 95].map((h, i) => (
                  <span
                    key={i}
                    className={`w-1 rounded-full transition-all duration-300 ${
                      isPlaying && !playbackError
                        ? 'bg-gradient-to-t from-orange-600 to-orange-400'
                        : 'bg-zinc-700 h-2'
                    }`}
                    style={{
                      height: isPlaying && !playbackError ? `${Math.max(15, (h * ((i % 3) + 1)) % 100)}%` : '20%',
                      animation: isPlaying && !playbackError
                        ? `pulse 0.${6 + (i % 5)}s ease-in-out infinite alternate`
                        : 'none',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Error Notification Strip inside Player Card */}
            {playbackError && (
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-left">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">This song can't be played inside VIBEWAVE.</p>
                    <p className="text-[11px] text-zinc-400">Open it on YouTube to listen, or choose another track.</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
                  <a
                    href={currentTrack?.youtubeId ? `https://www.youtube.com/watch?v=${currentTrack.youtubeId}` : siteConfig.youtubePlaylistUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs flex items-center gap-1.5 shadow transition-all"
                  >
                    <span>Open on YouTube</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <button
                    onClick={nextTrack}
                    className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all cursor-pointer"
                  >
                    Play Next
                  </button>
                </div>
              </div>
            )}

            {/* 3. Progress Scrubber Bar (Sleek Interface Style) */}
            <div className="space-y-2">
              <div className="relative group">
                <input
                  type="range"
                  min={0}
                  max={duration > 0 ? duration : 100}
                  value={currentTime}
                  onChange={handleSeek}
                  aria-label="Track playback progress slider"
                  className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-orange-500 hover:accent-orange-400 transition-all"
                  style={{
                    background: `linear-gradient(to right, #ea580c 0%, #f97316 ${
                      (currentTime / (duration || 1)) * 100
                    }%, rgba(255,255,255,0.1) ${(currentTime / (duration || 1)) * 100}%, rgba(255,255,255,0.1) 100%)`,
                  }}
                />
              </div>
              <div className="flex justify-between text-[10px] font-medium text-zinc-500 uppercase tracking-widest px-0.5">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* 4. Primary Transport Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              {/* Secondary toggles (Shuffle / Repeat) */}
              <div className="flex items-center gap-3">
                <button
                  onClick={toggleShuffle}
                  className={`p-2.5 rounded-full border transition-all cursor-pointer ${
                    isShuffle
                      ? 'bg-orange-500/20 border-orange-500/50 text-orange-400 shadow-sm'
                      : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
                  }`}
                  title="Shuffle playlist"
                >
                  <Shuffle className="w-4 h-4" />
                </button>

                <button
                  onClick={toggleRepeat}
                  className={`p-2.5 rounded-full border transition-all cursor-pointer ${
                    isRepeat
                      ? 'bg-orange-500/20 border-orange-500/50 text-orange-400 shadow-sm'
                      : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
                  }`}
                  title="Loop track"
                >
                  <Repeat className="w-4 h-4" />
                </button>
              </div>

              {/* Main Playback Buttons (Prev, Play/Pause, Next) */}
              <div className="flex items-center gap-6">
                {/* Previous */}
                <button
                  onClick={prevTrack}
                  className="text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  title="Previous Song"
                >
                  <SkipBack className="w-5 h-5 fill-current" />
                </button>

                {/* Center White Play / Pause Circle (from Sleek Interface design) */}
                <button
                  onClick={togglePlayPause}
                  className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-transform cursor-pointer"
                  title={isPlaying && !playbackError ? 'Pause' : 'Play'}
                >
                  {isPlaying && !playbackError ? (
                    <Pause className="w-6 h-6 fill-black" />
                  ) : (
                    <Play className="w-6 h-6 fill-black ml-0.5" />
                  )}
                </button>

                {/* Next */}
                <button
                  onClick={nextTrack}
                  className="text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  title="Next Song"
                >
                  <SkipForward className="w-5 h-5 fill-current" />
                </button>
              </div>

              {/* Volume Slider & Mute Toggle */}
              <div className="flex items-center gap-3 w-full sm:w-36">
                <button
                  onClick={toggleMute}
                  className="text-zinc-400 hover:text-white transition-colors cursor-pointer shrink-0"
                  title={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-4 h-4 text-orange-400" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
                <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolume}
                    aria-label="Volume controller"
                    className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-orange-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Playlist Section (5 Cols on desktop) */}
        <div id="playlist" className="lg:col-span-5 h-full">
          <Playlist />
        </div>
      </div>
    </section>
  );
};

