import { Track, PlaylistInfo, SiteConfig } from '../types';
import { siteConfig, defaultCuratedTracks } from '../config/siteConfig';

/**
 * Fetch health status of the backend API
 */
export async function getHealthStatus(): Promise<{ status: string; timestamp: string }> {
  try {
    const res = await fetch('/api/health');
    if (!res.ok) throw new Error('Health check failed');
    return await res.json();
  } catch {
    return { status: 'healthy (client-fallback)', timestamp: new Date().toISOString() };
  }
}

/**
 * Fetch dynamic site config from backend or fallback to siteConfig.ts
 */
export async function getConfig(): Promise<SiteConfig> {
  try {
    const res = await fetch('/api/config');
    if (!res.ok) throw new Error('Failed to load config from backend');
    const data = await res.json();
    return { ...siteConfig, ...data };
  } catch {
    return siteConfig;
  }
}

/**
 * Fetch playlist metadata and track items
 */
export async function getPlaylist(playlistId: string = siteConfig.youtubePlaylistId): Promise<PlaylistInfo> {
  try {
    const res = await fetch(`/api/playlist?id=${encodeURIComponent(playlistId)}`);
    if (!res.ok) throw new Error('Failed to fetch from backend playlist API');
    const data = await res.json();
    if (data && data.tracks && data.tracks.length > 0) {
      return data;
    }
  } catch (error) {
    console.warn('Backend playlist fetch fallback to curated playlist:', error);
  }

  // Fallback curated playlist
  return {
    id: playlistId,
    title: "VIBEWAVE Curated Sonic Universe",
    description: "Official YouTube Playlist • Handcrafted track collection",
    itemCount: defaultCuratedTracks.length,
    tracks: defaultCuratedTracks,
  };
}
