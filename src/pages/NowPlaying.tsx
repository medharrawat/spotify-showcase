import { useEffect, useState, useCallback } from 'react';
import {
  getNowPlaying,
  getRecentlyPlayed,
  type CurrentlyPlaying,
  type RecentItem,
} from '../api';

function timeAgo(iso: string): string {
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

function SoundBars() {
  return (
    <span className="flex items-end gap-[2px] h-[11px] shrink-0" aria-hidden="true">
      {/* Heights animate via keyframes defined in index.css */}
      <span className="w-[2.5px] rounded-[1.5px] bg-[var(--color-accent-blue)] h-1 origin-bottom [animation:var(--animate-bar-1)]" />
      <span className="w-[2.5px] rounded-[1.5px] bg-[var(--color-accent-blue)] h-1 origin-bottom [animation:var(--animate-bar-2)]" />
      <span className="w-[2.5px] rounded-[1.5px] bg-[var(--color-accent-blue)] h-1 origin-bottom [animation:var(--animate-bar-3)]" />
      <span className="w-[2.5px] rounded-[1.5px] bg-[var(--color-accent-blue)] h-1 origin-bottom [animation:var(--animate-bar-4)]" />
    </span>
  );
}

/** Skeleton matching the card layout to prevent layout shift on load */
function CardSkeleton() {
  return (
    <div
      className="w-full max-w-[280px] bg-[var(--color-surface-raised)] rounded-[14px] px-3 pt-[10px] pb-[9px] shadow-[0_2px_12px_rgba(0,0,0,0.08),0_0_0_1px_rgba(0,0,0,0.05)]"
      aria-hidden="true"
    >
      <div className="flex items-center gap-2 mb-[10px]">
        <div className="h-[10px] w-8 rounded-[6px] bg-black/7 [animation:var(--animate-shimmer)]" />
        <div className="h-[10px] w-24 rounded-[6px] bg-black/7 [animation:var(--animate-shimmer)]" />
      </div>
      <div className="flex items-center gap-[10px]">
        <div className="w-12 h-12 rounded-lg bg-black/7 shrink-0 [animation:var(--animate-shimmer)]" />
        <div className="flex-1 min-w-0">
          <div className="h-[10px] w-3/4 rounded-[6px] bg-black/7 mb-1 [animation:var(--animate-shimmer)]" />
          <div className="h-[10px] w-1/2 rounded-[6px] bg-black/7 [animation:var(--animate-shimmer)]" />
        </div>
      </div>
    </div>
  );
}

function ListeningCard({
  track,
  isPlaying,
  progressMs,
  label,
}: {
  track: NonNullable<CurrentlyPlaying['item']>;
  isPlaying: boolean;
  progressMs: number;
  label: string;
}) {
  const art = track.album.images?.[0]?.url;
  const artist = track.artists.map((a) => a.name).join(', ');
  const progress = track.duration_ms > 0 ? (progressMs / track.duration_ms) * 100 : 0;

  return (
    <a
      href={track.external_urls.spotify}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${isPlaying ? 'Now playing' : 'Last played'}: ${track.name} by ${artist} — open on Spotify`}
      className="block w-full max-w-[280px] bg-[var(--color-surface-raised)] rounded-[14px] px-3 pt-[10px] pb-[9px] shadow-[0_2px_12px_rgba(0,0,0,0.08),0_0_0_1px_rgba(0,0,0,0.05)] transition-[box-shadow,transform] duration-250 hover:shadow-[0_6px_20px_rgba(0,0,0,0.12),0_0_0_1px_rgba(0,0,0,0.05)] hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-[var(--color-accent-blue)] focus-visible:outline-offset-[3px] focus-visible:rounded-[14px]"
    >
      {/* Header */}
      <div className="flex items-center gap-1 mb-[10px]">
        <SoundBars />
        <span
          aria-hidden="true"
          className="font-[var(--font-body)] text-[11px] font-medium text-[var(--color-accent-blue)]"
        >
          {label}
        </span>
      </div>

      {/* Body */}
      <div className="flex items-center gap-[10px]">
        {art && (
          <img
            src={art}
            alt={`${track.name} album art`}
            draggable={false}
            className="w-12 h-12 rounded-lg object-cover shrink-0 shadow-[0_2px_6px_rgba(0,0,0,0.12)]"
          />
        )}
        <div className="flex-1 min-w-0">
          <p className="font-[var(--font-body)] text-[15px] font-bold tracking-[-0.2px] text-[var(--color-text-primary)] leading-[1.2] truncate mb-0.5">
            {track.name}
          </p>
          <p className="font-[var(--font-body)] text-[12px] text-[var(--color-text-secondary)] truncate">
            {artist}
          </p>
        </div>
      </div>

      {/* Progress bar */}
      {isPlaying && progress > 0 && (
        <div
          className="mt-[10px] h-[2.5px] bg-black/7 rounded-sm overflow-hidden"
          role="progressbar"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Track progress"
        >
          <div
            className="h-full bg-[var(--color-accent-spotify)] rounded-sm transition-[width] duration-1000 linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </a>
  );
}

function InfoTooltip() {
  const [show, setShow] = useState(false);

  return (
    <div className="absolute top-4 right-4 z-10">
      <button
        className="w-7 h-7 rounded-full bg-black/5 flex items-center justify-center text-black/40 transition-[background,color] duration-200 cursor-pointer hover:bg-black/8 hover:text-black/60 focus-visible:bg-black/8 focus-visible:text-black/60 focus-visible:outline-none"
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        onFocus={() => setShow(true)}
        onBlur={() => setShow(false)}
        aria-label="About this widget"
        aria-expanded={show}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
      </button>
      {show && (
        <div
          role="tooltip"
          className="absolute top-9 right-0 bg-[var(--color-tooltip-bg)] text-white px-[14px] py-[10px] rounded-[10px] font-[var(--font-body)] text-[12px] leading-[1.5] whitespace-nowrap shadow-[0_4px_16px_rgba(0,0,0,0.2)] pointer-events-none [animation:var(--animate-fade-in)]"
        >
          <p className="m-0 font-semibold mb-0.5">Updating live</p>
          <p className="m-0 opacity-70">Built with Kiro and Figma</p>
        </div>
      )}
    </div>
  );
}

export default function NowPlaying() {
  const [current, setCurrent] = useState<CurrentlyPlaying | null>(null);
  const [recent, setRecent] = useState<RecentItem[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const [nowData, recentData] = await Promise.all([
        getNowPlaying(),
        getRecentlyPlayed(),
      ]);
      setCurrent(nowData);
      setRecent(recentData?.items ?? []);
    } catch {
      // retry on next interval
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
    const id = setInterval(refresh, 10_000);
    return () => clearInterval(id);
  }, [refresh]);

  const track = current?.item;
  const isPlaying = current?.is_playing ?? false;
  const fallbackTrack = !track && recent.length > 0 ? recent[0].track : null;
  const fallbackTime = !track && recent.length > 0 ? recent[0].played_at : null;

  return (
    <div className="relative min-h-svh bg-[var(--color-surface)] flex items-center justify-center p-5">
      <InfoTooltip />

      {loading ? (
        <CardSkeleton />
      ) : track ? (
        <ListeningCard
          track={track}
          isPlaying={isPlaying}
          progressMs={current!.progress_ms}
          label="currently listening.."
        />
      ) : fallbackTrack ? (
        <ListeningCard
          track={fallbackTrack}
          isPlaying={false}
          progressMs={0}
          label={`last played · ${timeAgo(fallbackTime!)}`}
        />
      ) : null}
    </div>
  );
}
