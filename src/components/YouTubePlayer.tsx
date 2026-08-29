import React, { useEffect, useRef, useState } from 'react';
import { useMusic } from '../context/MusicContext';
import { YTPlayerInstance } from '../types';
import { siteConfig } from '../config/siteConfig';
import { Loader2, AlertTriangle, ExternalLink, SkipForward, Music, Disc3 } from 'lucide-react';

interface YouTubePlayerProps {
  playlistId?: string;
  initialVideoId?: string;
  className?: string;
}

export const YouTubePlayer: React.FC<YouTubePlayerProps> = ({
  playlistId = siteConfig.youtubePlaylistId,
  initialVideoId,
  className = '',
}) => {
  const {
    registerPlayer,
    onPlayerStateChange,
    currentTrack,
    handlePlayerError,
    playbackError,
    nextTrack,
    playlist,
  } = useMusic();

  const playerContainerRef = useRef<HTMLDivElement>(null);
  const playerInstanceRef = useRef<YTPlayerInstance | null>(null);
  const [isApiLoaded, setIsApiLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // 1. Load official YouTube IFrame API Script
  useEffect(() => {
    if (window.YT && window.YT.Player) {
      setIsApiLoaded(true);
      return;
    }

    const existingScript = document.getElementById('youtube-iframe-api');
    if (!existingScript) {
      const tag = document.createElement('script');
      tag.id = 'youtube-iframe-api';
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      if (firstScriptTag && firstScriptTag.parentNode) {
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
      } else {
        document.head.appendChild(tag);
      }
    }

    const prevOnReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (prevOnReady) prevOnReady();
      setIsApiLoaded(true);
    };

    // Fallback timer check in case callback was missed
    const checkTimer = setInterval(() => {
      if (window.YT && window.YT.Player) {
        setIsApiLoaded(true);
        clearInterval(checkTimer);
      }
    }, 500);

    return () => {
      clearInterval(checkTimer);
    };
  }, []);

  // 2. Initialize YouTube Player Instance
  useEffect(() => {
    if (!isApiLoaded || !playerContainerRef.current) return;

    const elementId = 'vibewave-yt-embed';
    let targetEl = document.getElementById(elementId);
    if (!targetEl) {
      targetEl = document.createElement('div');
      targetEl.id = elementId;
      playerContainerRef.current.innerHTML = '';
      playerContainerRef.current.appendChild(targetEl);
    }

    try {
      const playerVars: Record<string, unknown> = {
        autoplay: 0,
        controls: 1, // Full official controls
        enablejsapi: 1,
        rel: 0,
        modestbranding: 1,
        playsinline: 1,
        origin: typeof window !== 'undefined' ? window.location.origin : undefined,
      };

      const player = new window.YT.Player(elementId, {
        height: '100%',
        width: '100%',
        videoId: initialVideoId || (currentTrack?.youtubeId || undefined),
        playerVars,
        events: {
          onReady: (event) => {
            setIsLoading(false);
            playerInstanceRef.current = event.target;
            registerPlayer(event.target);
          },
          onStateChange: (event) => {
            onPlayerStateChange(event.data);
          },
          onError: (event) => {
            console.warn('YouTube IFrame Player Error event code:', event.data);
            setIsLoading(false);
            handlePlayerError(event.data, currentTrack?.youtubeId);
          },
        },
      });

      playerInstanceRef.current = player;
    } catch (err) {
      console.error('Failed to initialize YouTube Player:', err);
      setIsLoading(false);
      handlePlayerError(5, currentTrack?.youtubeId);
    }

    return () => {
      if (playerInstanceRef.current && typeof playerInstanceRef.current.destroy === 'function') {
        try {
          playerInstanceRef.current.destroy();
        } catch {
          // ignore
        }
      }
    };
  }, [isApiLoaded]);

  // Direct YouTube Link for the active track
  const youtubeDirectUrl = currentTrack?.youtubeId
    ? `https://www.youtube.com/watch?v=${currentTrack.youtubeId}`
    : siteConfig.youtubePlaylistUrl;

  return (
    <div
      className={`relative w-full aspect-video rounded-3xl overflow-hidden bg-black border border-white/10 shadow-2xl ${className}`}
    >
      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#050505]/90 backdrop-blur-md text-zinc-300">
          <Loader2 className="w-10 h-10 text-orange-500 animate-spin mb-3" />
          <p className="text-sm font-semibold tracking-wide">Connecting to YouTube Stream...</p>
          <p className="text-xs text-zinc-500 mt-1">VIBEWAVE Official Player</p>
        </div>
      )}

      {/* Clean VIBEWAVE Error State Overlay */}
      {playbackError && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center p-6 bg-gradient-to-b from-[#0a0a0a]/95 via-[#050505]/95 to-black/95 backdrop-blur-xl text-center">
          {/* Subtle Ambient Background Artwork with Blur */}
          {currentTrack?.thumbnail && (
            <div className="absolute inset-0 z-0 opacity-15 overflow-hidden pointer-events-none">
              <img
                src={currentTrack.thumbnail}
                alt=""
                className="w-full h-full object-cover blur-2xl scale-125"
              />
              <div className="absolute inset-0 bg-[#050505]/80" />
            </div>
          )}

          <div className="relative z-10 max-w-md mx-auto flex flex-col items-center">
            {/* Warning Icon Badge */}
            <div className="w-12 h-12 rounded-2xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400 mb-4 shadow-[0_0_20px_rgba(234,88,12,0.2)]">
              <AlertTriangle className="w-6 h-6" />
            </div>

            {/* Error Status Pill */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/15 border border-red-500/30 text-red-300 text-[11px] font-bold uppercase tracking-wider mb-3">
              <span>Embedding Restricted</span>
            </div>

            {/* Required Error Text */}
            <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mb-1.5">
              This song can't be played inside VIBEWAVE.
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mb-6 max-w-sm">
              Open it on YouTube to listen.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
              {/* 1. Open on YouTube Button */}
              <a
                href={youtubeDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(220,38,38,0.4)] transition-all cursor-pointer group"
              >
                <span>Open on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </a>

              {/* 2. Play Next Track Button */}
              {playlist.length > 1 && (
                <button
                  onClick={nextTrack}
                  className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <SkipForward className="w-3.5 h-3.5 text-orange-400" />
                  <span>Next Track</span>
                </button>
              )}
            </div>

            {/* Current Track Summary */}
            {currentTrack && (
              <div className="mt-5 flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/5 text-zinc-400 text-[11px]">
                <Disc3 className="w-3.5 h-3.5 text-orange-400" />
                <span className="truncate max-w-[220px] text-zinc-300 font-medium">{currentTrack.title}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Official YouTube Embed Target */}
      <div ref={playerContainerRef} className="w-full h-full" />

      {/* Subtle Bottom Accent Indicator */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-600 via-orange-400 to-orange-600 opacity-60" />
    </div>
  );
};

