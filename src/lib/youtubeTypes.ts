export interface YouTubePlaylistItem {
  id: string;
  snippet: {
    title: string;
    description: string;
    thumbnails: {
      default?: { url: string };
      medium?: { url: string };
      high?: { url: string };
      standard?: { url: string };
      maxres?: { url: string };
    };
    channelTitle: string;
    resourceId: {
      videoId: string;
    };
    position: number;
  };
  contentDetails?: {
    videoId: string;
    startAt?: string;
    endAt?: string;
  };
}
