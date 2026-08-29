import React, { useEffect, useState } from 'react';
import { Play, Pause, SkipForward, ChevronUp, Volume2, VolumeX, Sparkles, AlertTriangle, ExternalLink } from 'lucide-react';
import { useMusic } from '../context/MusicContext';
import { siteConfig } from '../config/siteConfig';

export const MiniPlayer: React.FC = () => {
  const {
    currentTrack,
    isPlaying,
    playbackError,
    togglePlayPause,
    nextTrack,
    volume,
    setPlayerVolume,
    isMuted,
    toggleMute,
    currentTime,
    duration,
  } = useMusic();

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      const playerEl = document.getElementById('player');
      if (!playerEl) return;
      const rect = playerEl.getBoundingClientRect();
      // If user has scrolled past the main player bottom or is above it far down
      const isPastPlayer = rect.bottom < 100 || rect.top > window.innerHeight + 100;
      setVisible(isPastPlayer && !!currentTrack);
    };

    window.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();
    return () => window.removeEventListener('scroll', checkScroll);
  }, [currentTrack]);

  const scrollToPlayer = () => {
    const el = document.getElementById('player');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!visible || !currentTrack) return null;

  return (
    <div
      id="floating-mini-player"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-40 animate-[slideUp_0.4s_ease-out]"
    >
      <div className="relative overflow-hidden rounded-3xl bg-black/80 backdrop-blur-2xl border border-white/10 shadow-2xl p-3 sm:p-3.5 flex items-center justify-between gap-3 text-white">
        {/* Top subtle progress line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-white/10">
          <div
            className={`h-full transition-all duration-300 ${
              playbackError
                ? 'bg-amber-500 w-full'
                : 'bg-gradient-to-r from-orange-600 to-orange-400'
            }`}
            style={{
              width: playbackError ? '100%' : `${(currentTime / (duration || 1)) * 100}%`,
            }}
          />
        </div>

        {/* Track Thumbnail & Title */}
        <div
          onClick={scrollToPlayer}
          className="flex items-center gap-3 min-w-0 flex-1 cursor-pointer group"
          title="Jump to Full Player"
        >
          <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-zinc-900 shrink-0 border border-white/10 shadow-md">
            <img
              src={currentTrack.thumbnail || siteConfig.profileImage}
              alt={currentTrack.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            />
            {isPlaying && !playbackError && (
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping" />
              </div>
            )}
            {playbackError && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h5 className="text-xs sm:text-sm font-semibold truncate group-hover:text-orange-400 transition-colors">
              {currentTrack.title}
            </h5>
            <p className="text-[11px] text-zinc-400 truncate">
              {playbackError ? (
                <span className="text-amber-400">Embed restricted — Open on YouTube</span>
              ) : (
                currentTrack.artist || 'Curated Sound'
              )}
            </p>
          </div>
        </div>

        {/* Mini Controls */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {playbackError ? (
            <a
              href={`https://www.youtube.com/watch?v=${currentTrack.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-red-600 hover:bg-red-500 text-white transition-colors cursor-pointer"
              title="Open on YouTube"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          ) : (
            <button
              onClick={togglePlayPause}
              className="w-9 h-9 rounded-full bg-white hover:bg-zinc-200 text-black flex items-center justify-center shadow-md transition-all active:scale-95 cursor-pointer"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-black" />
              ) : (
                <Play className="w-4 h-4 fill-black translate-x-0.5" />
              )}
            </button>
          )}

          {/* Next */}
          <button
            onClick={nextTrack}
            className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            title="Next Track"
          >
            <SkipForward className="w-4 h-4" />
          </button>

          {/* Expand / Jump to Player */}
          <button
            onClick={scrollToPlayer}
            className="p-2 rounded-full text-zinc-400 hover:text-orange-400 hover:bg-white/10 transition-colors cursor-pointer"
            title="Open Full Player"
          >
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

