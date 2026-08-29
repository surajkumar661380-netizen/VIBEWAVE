import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { Track, ThemeConfig, YTPlayerInstance, PlaybackError } from '../types';
import { siteConfig, defaultCuratedTracks } from '../config/siteConfig';
import { getPlaylist } from '../lib/api';

interface MusicContextType {
  currentTrack: Track | null;
  playlist: Track[];
  isPlaying: boolean;
  isBuffering: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isShuffle: boolean;
  isRepeat: boolean;
  activePlaylistId: string;
  currentTrackIndex: number;
  playerReady: boolean;
  playbackError: PlaybackError | null;
  restrictedTrackIds: string[];
  profileImage: string;
  setProfileImage: (image: string) => void;
  resetProfileImage: () => void;
  themeMode: 'dark' | 'light';
  toggleTheme: () => void;
  customTheme: ThemeConfig;
  updateTheme: (theme: Partial<ThemeConfig>) => void;
  showMiniPlayer: boolean;
  setShowMiniPlayer: (show: boolean) => void;
  // Controls
  playTrack: (track: Track, index?: number) => void;
  togglePlayPause: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  seekTo: (seconds: number) => void;
  setPlayerVolume: (vol: number) => void;
  toggleMute: () => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  changePlaylist: (playlistId: string) => Promise<void>;
  registerPlayer: (player: YTPlayerInstance) => void;
  onPlayerStateChange: (state: number) => void;
  onTimeUpdate: (time: number, dur: number) => void;
  handlePlayerError: (errorCode: number, videoId?: string) => void;
  clearPlaybackError: () => void;
}

const MusicContext = createContext<MusicContextType | null>(null);

export const MusicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [playlist, setPlaylist] = useState<Track[]>(defaultCuratedTracks);
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(defaultCuratedTracks[0] || null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isBuffering, setIsBuffering] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(240); // default duration
  const [volume, setVolumeState] = useState<number>(85);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isShuffle, setIsShuffle] = useState<boolean>(false);
  const [isRepeat, setIsRepeat] = useState<boolean>(false);
  const [activePlaylistId, setActivePlaylistId] = useState<string>(siteConfig.youtubePlaylistId);
  const [playerReady, setPlayerReady] = useState<boolean>(false);
  const [showMiniPlayer, setShowMiniPlayer] = useState<boolean>(false);
  const [playbackError, setPlaybackError] = useState<PlaybackError | null>(null);
  const [restrictedTrackIds, setRestrictedTrackIds] = useState<string[]>([]);

  // Profile image state with localStorage persistence
  const [profileImage, setProfileImageState] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('vibewave_custom_profile_image');
      if (saved && saved.length > 5) return saved;
    } catch {
      // ignore
    }
    return siteConfig.profileImage;
  });

  const setProfileImage = useCallback((newImage: string) => {
    setProfileImageState(newImage);
    try {
      localStorage.setItem('vibewave_custom_profile_image', newImage);
    } catch (e) {
      console.warn('Failed to save profile image to localStorage', e);
    }
  }, []);

  const resetProfileImage = useCallback(() => {
    setProfileImageState(siteConfig.profileImage);
    try {
      localStorage.removeItem('vibewave_custom_profile_image');
    } catch {
      // ignore
    }
  }, []);
  
  // Theme state
  const [themeMode, setThemeMode] = useState<'dark' | 'light'>('dark');
  const [customTheme, setCustomTheme] = useState<ThemeConfig>(siteConfig.theme);

  const playerRef = useRef<YTPlayerInstance | null>(null);
  const progressTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize theme mode on html element
  useEffect(() => {
    const root = document.documentElement;
    if (themeMode === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
  }, [themeMode]);

  // Load initial playlist from API
  useEffect(() => {
    let isMounted = true;
    getPlaylist(siteConfig.youtubePlaylistId).then((data) => {
      if (isMounted && data.tracks.length > 0) {
        setPlaylist(data.tracks);
        if (!currentTrack) {
          setCurrentTrack(data.tracks[0]);
          setCurrentTrackIndex(0);
        }
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const toggleTheme = () => {
    setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const updateTheme = (updated: Partial<ThemeConfig>) => {
    setCustomTheme((prev) => ({ ...prev, ...updated }));
  };

  const registerPlayer = (player: YTPlayerInstance) => {
    playerRef.current = player;
    setPlayerReady(true);
    try {
      player.setVolume(volume);
    } catch {
      // ignore
    }
  };

  const clearPlaybackError = () => {
    setPlaybackError(null);
  };

  const handlePlayerError = useCallback((errorCode: number, videoId?: string) => {
    const targetVideoId = videoId || currentTrack?.youtubeId || '';
    const isRestricted = errorCode === 150 || errorCode === 101 || errorCode === 100;
    
    let message = "This video is unavailable for embedded playback.";
    if (errorCode === 150 || errorCode === 101) {
      message = "This song can't be played inside VIBEWAVE due to embedding restrictions. Open it on YouTube to listen.";
    } else if (errorCode === 100) {
      message = "This song was not found or has been removed on YouTube.";
    } else if (errorCode === 2 || errorCode === 5) {
      message = "Unable to initialize HTML5 player stream.";
    }

    setIsPlaying(false);
    setIsBuffering(false);
    setPlaybackError({
      code: errorCode,
      message,
      videoId: targetVideoId,
      isRestricted,
    });

    if (targetVideoId) {
      setRestrictedTrackIds((prev) => {
        if (!prev.includes(targetVideoId)) {
          return [...prev, targetVideoId];
        }
        return prev;
      });
    }
  }, [currentTrack]);

  // Progress polling when playing
  useEffect(() => {
    if (isPlaying && playerRef.current && !playbackError) {
      progressTimerRef.current = setInterval(() => {
        try {
          if (playerRef.current && typeof playerRef.current.getCurrentTime === 'function') {
            const time = playerRef.current.getCurrentTime();
            const dur = playerRef.current.getDuration();
            if (typeof time === 'number' && !isNaN(time)) {
              setCurrentTime(time);
            }
            if (typeof dur === 'number' && !isNaN(dur) && dur > 0) {
              setDuration(dur);
            }
          }
        } catch {
          // ignore
        }
      }, 500);
    } else {
      if (progressTimerRef.current) {
        clearInterval(progressTimerRef.current);
      }
    }

    return () => {
      if (progressTimerRef.current) {
        clearInterval(progressTimerRef.current);
      }
    };
  }, [isPlaying, playbackError]);

  const onPlayerStateChange = useCallback((state: number) => {
    // 1: PLAYING, 2: PAUSED, 3: BUFFERING, 0: ENDED, 5: CUED
    if (state === 1) {
      setIsPlaying(true);
      setIsBuffering(false);
      setPlaybackError(null);
    } else if (state === 2) {
      setIsPlaying(false);
      setIsBuffering(false);
    } else if (state === 3) {
      setIsBuffering(true);
    } else if (state === 0) {
      setIsPlaying(false);
      setIsBuffering(false);
      // Track ended -> auto next or repeat
      if (isRepeat) {
        if (playerRef.current) {
          playerRef.current.seekTo(0);
          playerRef.current.playVideo();
        }
      } else {
        nextTrack();
      }
    }
  }, [isRepeat]);

  const onTimeUpdate = (time: number, dur: number) => {
    setCurrentTime(time);
    if (dur > 0) setDuration(dur);
  };

  const playTrack = (track: Track, index?: number) => {
    const idx = index !== undefined ? index : playlist.findIndex((t) => t.id === track.id || t.youtubeId === track.youtubeId);
    setCurrentTrack(track);
    if (idx !== -1) setCurrentTrackIndex(idx);
    setPlaybackError(null);

    if (playerRef.current) {
      try {
        if (track.youtubeId) {
          playerRef.current.loadVideoById(track.youtubeId);
          playerRef.current.playVideo();
        } else if (idx !== -1) {
          playerRef.current.playVideoAt(idx);
        }
        setIsPlaying(true);
      } catch (err) {
        console.error('Error playing track on YouTube Player:', err);
      }
    }
  };

  const togglePlayPause = () => {
    if (playbackError) {
      // If currently errored, try re-triggering or skip
      if (currentTrack) {
        playTrack(currentTrack, currentTrackIndex);
      }
      return;
    }

    if (!playerRef.current) {
      setIsPlaying(!isPlaying);
      return;
    }
    try {
      if (isPlaying) {
        playerRef.current.pauseVideo();
        setIsPlaying(false);
      } else {
        playerRef.current.playVideo();
        setIsPlaying(true);
      }
    } catch (err) {
      console.warn('Error toggling play/pause:', err);
      setIsPlaying(!isPlaying);
    }
  };

  const nextTrack = () => {
    if (playlist.length === 0) return;
    let nextIdx = 0;
    if (isShuffle) {
      nextIdx = Math.floor(Math.random() * playlist.length);
    } else {
      nextIdx = (currentTrackIndex + 1) % playlist.length;
    }
    const nextT = playlist[nextIdx];
    if (nextT) {
      playTrack(nextT, nextIdx);
    }
  };

  const prevTrack = () => {
    if (playlist.length === 0) return;
    // If past 4 seconds, restart current track
    if (currentTime > 4 && playerRef.current) {
      try {
        playerRef.current.seekTo(0);
        setCurrentTime(0);
        return;
      } catch {
        // ignore
      }
    }
    const prevIdx = (currentTrackIndex - 1 + playlist.length) % playlist.length;
    const prevT = playlist[prevIdx];
    if (prevT) {
      playTrack(prevT, prevIdx);
    }
  };

  const seekTo = (seconds: number) => {
    setCurrentTime(seconds);
    if (playerRef.current) {
      try {
        playerRef.current.seekTo(seconds, true);
      } catch (err) {
        console.warn('Seek error:', err);
      }
    }
  };

  const setPlayerVolume = (vol: number) => {
    const clamped = Math.max(0, Math.min(100, vol));
    setVolumeState(clamped);
    if (clamped > 0 && isMuted) {
      setIsMuted(false);
    }
    if (playerRef.current) {
      try {
        playerRef.current.setVolume(clamped);
        if (isMuted && clamped > 0) {
          playerRef.current.unMute();
        }
      } catch (err) {
        console.warn('Volume set error:', err);
      }
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (playerRef.current) {
      try {
        if (nextMuted) {
          playerRef.current.mute();
        } else {
          playerRef.current.unMute();
          playerRef.current.setVolume(volume);
        }
      } catch (err) {
        console.warn('Mute toggle error:', err);
      }
    }
  };

  const toggleShuffle = () => {
    setIsShuffle(!isShuffle);
    if (playerRef.current && typeof playerRef.current.setShuffle === 'function') {
      try {
        playerRef.current.setShuffle(!isShuffle);
      } catch {
        // ignore
      }
    }
  };

  const toggleRepeat = () => {
    setIsRepeat(!isRepeat);
    if (playerRef.current && typeof playerRef.current.setLoop === 'function') {
      try {
        playerRef.current.setLoop(!isRepeat);
      } catch {
        // ignore
      }
    }
  };

  const changePlaylist = async (newId: string) => {
    const cleanId = newId.trim();
    if (!cleanId) return;
    setActivePlaylistId(cleanId);
    setPlaybackError(null);
    const data = await getPlaylist(cleanId);
    if (data && data.tracks.length > 0) {
      setPlaylist(data.tracks);
      setCurrentTrack(data.tracks[0]);
      setCurrentTrackIndex(0);
      if (playerRef.current) {
        try {
          if (data.tracks[0]?.youtubeId) {
            playerRef.current.loadVideoById(data.tracks[0].youtubeId);
            playerRef.current.playVideo();
          }
        } catch {
          // ignore
        }
      }
    }
  };

  return (
    <MusicContext.Provider
      value={{
        currentTrack,
        playlist,
        isPlaying,
        isBuffering,
        currentTime,
        duration,
        volume,
        isMuted,
        isShuffle,
        isRepeat,
        activePlaylistId,
        currentTrackIndex,
        playerReady,
        playbackError,
        restrictedTrackIds,
        profileImage,
        setProfileImage,
        resetProfileImage,
        themeMode,
        toggleTheme,
        customTheme,
        updateTheme,
        showMiniPlayer,
        setShowMiniPlayer,
        playTrack,
        togglePlayPause,
        nextTrack,
        prevTrack,
        seekTo,
        setPlayerVolume,
        toggleMute,
        toggleShuffle,
        toggleRepeat,
        changePlaylist,
        registerPlayer,
        onPlayerStateChange,
        onTimeUpdate,
        handlePlayerError,
        clearPlaybackError,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
};

export const useMusic = () => {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error('useMusic must be used within a MusicProvider');
  }
  return context;
};

