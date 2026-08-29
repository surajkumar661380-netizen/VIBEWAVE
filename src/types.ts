export interface Track {
  id: string;
  youtubeId: string;
  title: string;
  artist: string;
  duration?: string;
  thumbnail: string;
  category?: string;
  vibe?: string;
  index?: number;
  isRestricted?: boolean;
}

export interface PlaybackError {
  code: number;
  message: string;
  videoId?: string;
  isRestricted: boolean;
}

export interface PlaylistInfo {
  id: string;
  title: string;
  description: string;
  itemCount: number;
  tracks: Track[];
}

export interface ThemeConfig {
  primary: string;
  primaryHover: string;
  secondary: string;
  accent: string;
  backgroundDark: string;
  backgroundLight: string;
  glassOpacity: number;
  blurStrength: string;
  borderRadius: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  profileImage: string;
  fallbackProfileImage?: string;
  youtubePlaylistId: string;
  youtubePlaylistUrl: string;
  hero: {
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryButtonText: string;
    secondaryButtonText: string;
    badgeText: string;
  };
  about: {
    heading: string;
    subheading: string;
    bio: string;
    extendedBio: string;
    favoriteGenres: string[];
    musicPhilosophy: string;
    listeningHabits: string;
    equipment: string[];
    stats: { label: string; value: string }[];
  };
  socialLinks: {
    name: string;
    url: string;
    icon: string;
  }[];
  theme: ThemeConfig;
  footer: {
    copyright: string;
    text: string;
    quote: string;
  };
}

export type PlayerState = 'unstarted' | 'ended' | 'playing' | 'paused' | 'buffering' | 'cued';

declare global {
  interface Window {
    YT: {
      Player: new (
        elementId: string | HTMLElement,
        options: {
          height?: string | number;
          width?: string | number;
          videoId?: string;
          playerVars?: {
            autoplay?: 0 | 1;
            controls?: 0 | 1 | 2;
            disablekb?: 0 | 1;
            enablejsapi?: 0 | 1;
            fs?: 0 | 1;
            hl?: string;
            iv_load_policy?: 1 | 3;
            list?: string;
            listType?: 'playlist' | 'search' | 'user_uploads';
            loop?: 0 | 1;
            modestbranding?: 0 | 1;
            origin?: string;
            playlist?: string;
            playsinline?: 0 | 1;
            rel?: 0 | 1;
            start?: number;
          };
          events?: {
            onReady?: (event: { target: YTPlayerInstance }) => void;
            onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
            onPlaybackQualityChange?: (event: { data: string; target: YTPlayerInstance }) => void;
            onPlaybackRateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
            onError?: (event: { data: number; target: YTPlayerInstance }) => void;
          };
        }
      ) => YTPlayerInstance;
      PlayerState: {
        UNSTARTED: number;
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
        BUFFERING: number;
        CUED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

export interface YTPlayerInstance {
  playVideo(): void;
  pauseVideo(): void;
  stopVideo(): void;
  seekTo(seconds: number, allowSeekAhead?: boolean): void;
  nextVideo(): void;
  previousVideo(): void;
  playVideoAt(index: number): void;
  mute(): void;
  unMute(): void;
  isMuted(): boolean;
  setVolume(volume: number): void;
  getVolume(): number;
  setSize(width: number, height: number): object;
  getPlaybackRate(): number;
  setPlaybackRate(suggestedRate: number): void;
  getAvailablePlaybackRates(): number[];
  setLoop(loopPlaylists: boolean): void;
  setShuffle(shufflePlaylist: boolean): void;
  getVideoLoadedFraction(): number;
  getPlayerState(): number;
  getCurrentTime(): number;
  getDuration(): number;
  getVideoUrl(): string;
  getVideoEmbedCode(): string;
  getPlaylist(): string[];
  getPlaylistIndex(): number;
  loadVideoById(videoId: string, startSeconds?: number): void;
  cueVideoById(videoId: string, startSeconds?: number): void;
  loadPlaylist(
    playlist: string | string[] | { list: string; listType?: string; index?: number; startSeconds?: number },
    index?: number,
    startSeconds?: number
  ): void;
  cuePlaylist(
    playlist: string | string[] | { list: string; listType?: string; index?: number; startSeconds?: number },
    index?: number,
    startSeconds?: number
  ): void;
  destroy(): void;
  getIframe(): HTMLIFrameElement;
}

