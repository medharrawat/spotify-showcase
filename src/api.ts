// All data comes from our own backend — no Spotify auth on the client.

const BASE = import.meta.env.VITE_API_URL || '/api';

export async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`);
  if (res.status === 204) return null as T;
  if (!res.ok) throw new Error(`API error ${res.status}: ${path}`);
  return res.json();
}

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SpotifyImage {
  url: string;
  width: number;
  height: number;
}

export interface SpotifyArtist {
  id: string;
  name: string;
  images: SpotifyImage[];
  genres: string[];
  external_urls: { spotify: string };
}

export interface SpotifyTrack {
  id: string;
  name: string;
  artists: { name: string; id: string }[];
  album: { name: string; images: SpotifyImage[] };
  duration_ms: number;
  external_urls: { spotify: string };
}

export interface CurrentlyPlaying {
  is_playing: boolean;
  progress_ms: number;
  item: SpotifyTrack | null;
}

export interface RecentItem {
  track: SpotifyTrack;
  played_at: string;
}

export interface RecentlyPlayed {
  items: RecentItem[];
}

// ─── API calls ────────────────────────────────────────────────────────────────

export const getNowPlaying = () =>
  get<CurrentlyPlaying | null>('/now-playing');

export const getRecentlyPlayed = () =>
  get<RecentlyPlayed>('/recent');

export const getTopArtists = () =>
  get<{ items: SpotifyArtist[] }>('/top-artists');

export const getTopTracks = () =>
  get<{ items: SpotifyTrack[] }>('/top-tracks');
