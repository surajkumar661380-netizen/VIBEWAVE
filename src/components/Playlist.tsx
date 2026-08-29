import React, { useState, useMemo } from 'react';
import { Search, Shuffle, Play, Filter, Music, Sparkles } from 'lucide-react';
import { useMusic } from '../context/MusicContext';
import { SongCard } from './SongCard';

export const Playlist: React.FC = () => {
  const { playlist, currentTrack, playTrack, toggleShuffle, isShuffle } = useMusic();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Extract unique categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    playlist.forEach((track) => {
      if (track.category) set.add(track.category);
    });
    return ['All', ...Array.from(set)];
  }, [playlist]);

  // Filtered tracks based on query and category
  const filteredTracks = useMemo(() => {
    return playlist.filter((track) => {
      const matchesCategory =
        selectedCategory === 'All' || track.category?.toLowerCase() === selectedCategory.toLowerCase();

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        track.title.toLowerCase().includes(q) ||
        track.artist.toLowerCase().includes(q) ||
        track.vibe?.toLowerCase().includes(q) ||
        track.category?.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [playlist, selectedCategory, searchQuery]);

  const handlePlayAll = () => {
    if (filteredTracks.length > 0) {
      playTrack(filteredTracks[0], 0);
    }
  };

  return (
    <div className="flex flex-col h-full bg-black/40 backdrop-blur-xl rounded-3xl border border-white/10 p-5 sm:p-6 shadow-2xl">
      {/* Header & Stats (Sleek Interface Style) */}
      <div className="flex items-center justify-between pb-4 border-b border-white/5">
        <div className="flex items-center gap-3">
          <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400">Up Next</h3>
          <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30">
            {filteredTracks.length} Tracks
          </span>
        </div>

        {/* Quick Batch Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleShuffle}
            className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer border ${
              isShuffle
                ? 'bg-orange-500/20 border-orange-500/50 text-orange-400'
                : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white hover:bg-white/10'
            }`}
            title="Toggle Shuffle"
          >
            <Shuffle className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={handlePlayAll}
            className="px-3.5 py-1.5 rounded-full bg-orange-500 hover:bg-orange-400 text-black font-bold text-xs flex items-center gap-1.5 shadow-[0_0_15px_rgba(234,88,12,0.3)] transition-all cursor-pointer"
          >
            <Play className="w-3 h-3 fill-black" />
            <span>Play Top</span>
          </button>
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="relative my-4">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search tracks, artists, vibe..."
          className="w-full bg-white/5 border border-white/10 focus:border-orange-500/60 focus:ring-1 focus:ring-orange-500/30 rounded-2xl pl-10 pr-4 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition-all"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-zinc-500 hover:text-zinc-300 cursor-pointer"
          >
            Clear
          </button>
        )}
      </div>

      {/* Category Pills Filter */}
      {categories.length > 1 && (
        <div className="flex items-center gap-1.5 pb-3 overflow-x-auto no-scrollbar">
          <Filter className="w-3 h-3 text-zinc-500 shrink-0 ml-1 mr-1" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-orange-500 text-black font-bold shadow-sm'
                  : 'bg-white/5 text-zinc-400 hover:text-zinc-200 hover:bg-white/10 border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Scrollable Song Cards List */}
      <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 max-h-[380px] sm:max-h-[420px] custom-scrollbar">
        {filteredTracks.length > 0 ? (
          filteredTracks.map((track, idx) => {
            const isCurrentActive =
              currentTrack?.id === track.id || currentTrack?.youtubeId === track.youtubeId;
            return (
              <SongCard
                key={track.id || track.youtubeId || idx}
                track={track}
                index={idx}
                isActive={isCurrentActive}
              />
            );
          })
        ) : (
          <div className="py-12 text-center text-zinc-500">
            <Music className="w-10 h-10 mx-auto text-zinc-600 mb-2 stroke-1" />
            <p className="text-sm font-medium">No tracks found matching "{searchQuery}"</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-3 text-xs text-orange-400 hover:underline"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>

      {/* Sleek Interface Vibe Stats Box */}
      <div className="mt-4 p-4 rounded-3xl bg-gradient-to-br from-white/5 to-transparent border border-white/10">
        <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Your Vibe Stats</h4>
        <div className="flex gap-4 justify-between">
          <div className="text-center">
            <p className="text-lg font-bold text-white">{playlist.length}</p>
            <p className="text-[10px] text-zinc-500 uppercase font-medium">Tracks</p>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="text-center">
            <p className="text-lg font-bold text-white">2.8h</p>
            <p className="text-[10px] text-zinc-500 uppercase font-medium">Length</p>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="text-center">
            <p className="text-lg font-bold text-orange-400">8.9k</p>
            <p className="text-[10px] text-zinc-500 uppercase font-medium">Streams</p>
          </div>
        </div>
      </div>
    </div>
  );
};
