import React from 'react';
import { Play, Pause, Music, Sparkles, ExternalLink, AlertTriangle } from 'lucide-react';
import { Track } from '../types';
import { useMusic } from '../context/MusicContext';

interface SongCardProps {
  track: Track;
  index: number;
  isActive: boolean;
}

export const SongCard: React.FC<SongCardProps> = ({ track, index, isActive }) => {
  const { playTrack, isPlaying, togglePlayPause, restrictedTrackIds, playbackError } = useMusic();

  const isRestricted =
    restrictedTrackIds.includes(track.youtubeId) ||
    restrictedTrackIds.includes(track.id) ||
    (isActive && !!playbackError);

  const isCurrentPlaying = isActive && isPlaying && !playbackError;

  const handleCardClick = (e: React.MouseEvent) => {
    // If clicking external button, ignore
    if ((e.target as HTMLElement).closest('.external-yt-link')) {
      return;
    }
    if (isActive) {
      togglePlayPause();
    } else {
      playTrack(track, index);
    }
  };

  return (
    <div
      onClick={handleCardClick}
      id={`song-card-${track.id || index}`}
      className={`group relative flex items-center gap-3.5 p-3 rounded-2xl transition-all duration-200 cursor-pointer border ${
        isActive
          ? isRestricted
            ? 'bg-amber-500/10 border-amber-500/30 shadow-lg shadow-amber-500/5'
            : 'bg-orange-500/10 border-orange-500/20 shadow-lg shadow-orange-500/5'
          : 'bg-white/5 hover:bg-white/10 border-white/5 hover:border-white/10'
      }`}
    >
      {/* Sleek Interface Neon Left Active Pill Indicator */}
      {isActive && (
        <div
          className={`absolute left-[-2px] top-1/4 bottom-1/4 w-1 rounded-full shadow-lg ${
            isRestricted ? 'bg-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.8)]' : 'bg-orange-500 shadow-[0_0_12px_rgba(249,115,22,0.8)]'
          }`}
        />
      )}

      {/* 1. Track Index / Play Icon Overlay */}
      <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden bg-zinc-900 shrink-0 border border-white/10">
        <img
          src={track.thumbnail}
          alt={track.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80';
          }}
        />

        {/* Hover / Active Play Button Overlay */}
        <div
          className={`absolute inset-0 bg-black/50 backdrop-blur-[1px] flex items-center justify-center transition-opacity ${
            isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
          }`}
        >
          {isCurrentPlaying ? (
            <div className="w-8 h-8 rounded-full bg-orange-500 text-black flex items-center justify-center shadow-lg">
              <Pause className="w-4 h-4 fill-black" />
            </div>
          ) : isRestricted && isActive ? (
            <div className="w-8 h-8 rounded-full bg-amber-500 text-black flex items-center justify-center shadow-lg">
              <AlertTriangle className="w-4 h-4 text-black" />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
              <Play className="w-4 h-4 fill-black translate-x-0.5" />
            </div>
          )}
        </div>

        {/* Live Audio Bars for active card when actually playing */}
        {isCurrentPlaying && (
          <div className="absolute bottom-1 right-1 flex items-end gap-0.5 px-1 py-0.5 rounded bg-black/80 backdrop-blur-xs">
            <span className="w-1 h-3 bg-orange-500 rounded-full animate-pulse" />
            <span className="w-1 h-2 bg-orange-500 rounded-full animate-pulse delay-75" />
            <span className="w-1 h-4 bg-orange-500 rounded-full animate-pulse delay-150" />
          </div>
        )}
      </div>

      {/* 2. Track Metadata */}
      <div className="flex-1 min-w-0 pr-1">
        <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
          {isActive && (
            isRestricted ? (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-400 bg-amber-500/20 px-2 py-0.5 rounded-full border border-amber-500/30">
                <AlertTriangle className="w-2.5 h-2.5" />
                Restricted
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-orange-400 bg-orange-500/20 px-2 py-0.5 rounded-full border border-orange-500/30">
                <Sparkles className="w-2.5 h-2.5" />
                Playing
              </span>
            )
          )}

          {isRestricted && !isActive && (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-300/80 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
              YouTube Only
            </span>
          )}

          {track.category && (
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded-full">
              {track.category}
            </span>
          )}
        </div>

        <h4
          className={`text-sm font-semibold truncate transition-colors ${
            isActive
              ? isRestricted
                ? 'text-amber-400 font-bold'
                : 'text-orange-400 font-bold'
              : 'text-zinc-200 group-hover:text-white'
          }`}
          title={track.title}
        >
          {track.title}
        </h4>

        <div className="flex items-center gap-2 text-xs text-zinc-500 mt-0.5">
          <span className="truncate max-w-[160px]">{track.artist || 'Curated Sound'}</span>
          {track.vibe && (
            <>
              <span className="w-1 h-1 rounded-full bg-zinc-700" />
              <span className="text-[11px] text-zinc-500 truncate">{track.vibe}</span>
            </>
          )}
        </div>
      </div>

      {/* 3. Duration & Quick Action */}
      <div className="flex flex-col items-end gap-1 shrink-0 text-right">
        {isRestricted ? (
          <a
            href={`https://www.youtube.com/watch?v=${track.youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
            title="Open on YouTube"
            className="external-yt-link p-1.5 rounded-lg bg-red-600/20 hover:bg-red-600/40 text-red-300 border border-red-500/30 transition-all cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : (
          <span className="text-xs font-mono text-zinc-400">
            {track.duration || '3:30'}
          </span>
        )}
        <span className="text-[10px] font-mono text-zinc-600">
          #{String(index + 1).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
};

