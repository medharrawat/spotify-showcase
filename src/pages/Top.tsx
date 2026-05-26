import { useEffect, useState, useRef, useCallback } from 'react';
import { get, type SpotifyArtist, type SpotifyTrack } from '../api';

type TimeRange = 'short_term' | 'medium_term' | 'long_term';

const RANGE_LABELS: Record<TimeRange, string> = {
  short_term: 'last 4 weeks',
  medium_term: 'last 6 months',
  long_term: 'all time',
};

async function fetchTop<T>(endpoint: string, range: TimeRange): Promise<T[]> {
  const data = await get<{ items: T[] }>(`${endpoint}?range=${range}`);
  return data.items;
}

// Shared SVG icon for the info button
const InfoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

function InfoTooltip({ text }: { text: string }) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative flex items-center">
      <button
        className="w-6 h-6 flex items-center justify-center text-black/40 transition-colors duration-200 cursor-pointer shrink-0 rounded-full hover:text-black/60 hover:bg-black/5 focus-visible:text-black/60 focus-visible:bg-black/5 focus-visible:outline-none"
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        onFocus={() => setShow(true)}
        onBlur={() => setShow(false)}
        aria-label="About this page"
        aria-expanded={show}
      >
        <InfoIcon />
      </button>
      {show && (
        <div
          role="tooltip"
          className="absolute top-8 left-1/2 -translate-x-1/2 bg-[var(--color-tooltip-bg)] text-white px-3 py-2 rounded-lg font-[var(--font-body)] text-[12px] leading-[1.4] whitespace-nowrap shadow-[0_4px_16px_rgba(0,0,0,0.2)] pointer-events-none z-10 [animation:var(--animate-fade-in-up)]"
        >
          <p className="m-0">{text}</p>
        </div>
      )}
    </div>
  );
}

function ArtistCard({ artist, rank }: { artist: SpotifyArtist; rank: number }) {
  const img = artist.images?.[0]?.url;
  return (
    <div className="flex flex-col gap-2 group transition-transform duration-250 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-0.5">
      <a
        href={artist.external_urls.spotify}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${artist.name} on Spotify`}
        className="relative aspect-square bg-[var(--color-placeholder)] overflow-hidden rounded-[14px] shadow-[0_2px_8px_rgba(0,0,0,0.07),0_0_0_1px_rgba(0,0,0,0.04)] block focus-visible:outline-2 focus-visible:outline-[var(--color-accent-blue)] focus-visible:outline-offset-[3px] focus-visible:rounded-[14px]"
      >
        {img ? (
          <img
            src={img}
            alt=""
            draggable={false}
            className="w-full h-full object-cover block transition-transform duration-350 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[var(--color-placeholder-icon)]" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
              <circle cx="9" cy="7" r="4" />
            </svg>
          </div>
        )}
      </a>
      {/* Overlay text — visible on hover and when link is focused */}
      <div
        aria-hidden="true"
        className="flex flex-col gap-0.5 opacity-0 transition-opacity duration-250 group-hover:opacity-100 group-focus-within:opacity-100"
      >
        <span className="font-[var(--font-body)] text-[10px] font-bold text-[var(--color-accent-spotify)]">#{rank}</span>
        <span className="font-[var(--font-body)] text-[13px] font-semibold text-[var(--color-text-primary)] leading-[1.3] line-clamp-2">{artist.name}</span>
        {artist.genres?.[0] && (
          <span className="font-[var(--font-body)] text-[11px] text-[var(--color-text-secondary)] truncate capitalize">{artist.genres[0]}</span>
        )}
      </div>
    </div>
  );
}

function TrackCard({ track, rank }: { track: SpotifyTrack; rank: number }) {
  const img = track.album.images?.[0]?.url;
  const artistNames = track.artists.map((a) => a.name).join(', ');
  return (
    <div className="flex flex-col gap-2 group transition-transform duration-250 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-0.5">
      <a
        href={track.external_urls.spotify}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${track.name} by ${artistNames} — open on Spotify`}
        className="relative aspect-square bg-[var(--color-placeholder)] overflow-hidden rounded-[14px] shadow-[0_2px_8px_rgba(0,0,0,0.07),0_0_0_1px_rgba(0,0,0,0.04)] block focus-visible:outline-2 focus-visible:outline-[var(--color-accent-blue)] focus-visible:outline-offset-[3px] focus-visible:rounded-[14px]"
      >
        {img ? (
          <img
            src={img}
            alt=""
            draggable={false}
            className="w-full h-full object-cover block transition-transform duration-350 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[var(--color-placeholder-icon)]" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="16" r="3" />
            </svg>
          </div>
        )}
      </a>
      <div
        aria-hidden="true"
        className="flex flex-col gap-0.5 opacity-0 transition-opacity duration-250 group-hover:opacity-100 group-focus-within:opacity-100"
      >
        <span className="font-[var(--font-body)] text-[10px] font-bold text-[var(--color-accent-spotify)]">#{rank}</span>
        <span className="font-[var(--font-body)] text-[13px] font-semibold text-[var(--color-text-primary)] leading-[1.3] line-clamp-2">{track.name}</span>
        <span className="font-[var(--font-body)] text-[11px] text-[var(--color-text-secondary)] truncate">{artistNames}</span>
      </div>
    </div>
  );
}

export default function Top() {
  const [range, setRange] = useState<TimeRange>('medium_term');
  const [artists, setArtists] = useState<SpotifyArtist[]>([]);
  const [tracks, setTracks] = useState<SpotifyTrack[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLoading(true);
    setError(false);
    Promise.all([
      fetchTop<SpotifyArtist>('/top-artists', range),
      fetchTop<SpotifyTrack>('/top-tracks', range),
    ])
      .then(([a, t]) => { setArtists(a); setTracks(t); })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [range]);

  const handleFilterKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Escape') setFilterOpen(false);
  }, []);

  useEffect(() => {
    if (!filterOpen) return;
    function handleOutside(e: MouseEvent) {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setFilterOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [filterOpen]);

  return (
    <div className="min-h-svh bg-[var(--color-surface)]">
      <main className="w-full px-10 pt-16 pb-20 md:px-5 md:pt-16 md:pb-12 sm:px-4 sm:pt-12 sm:pb-10">

        {loading && (
          <div className="flex items-center justify-center min-h-[60vh]">
            <div
              className="w-[26px] h-[26px] rounded-full border-2 border-black/8 border-t-[var(--color-accent-spotify)] [animation:var(--animate-spin-smooth)]"
              role="status"
              aria-label="Loading"
            />
          </div>
        )}

        {!loading && error && (
          <div className="flex items-center justify-center min-h-[60vh]">
            <p className="font-[var(--font-body)] text-[14px] text-[var(--color-text-muted)]" role="alert">
              couldn't load data. is the server running?
            </p>
          </div>
        )}

        {!loading && !error && (
          <div className="flex flex-col gap-8 items-start w-full [animation:var(--animate-content-in)]">

            {/* Header */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-[10px]">
                <h1 className="font-[var(--font-heading)] text-[30px] font-semibold tracking-[-0.5px] text-[var(--color-text-primary)] leading-[1.15]">
                  What I'm listening to
                </h1>
                <InfoTooltip text="Updated live from Spotify, built with Kiro and Claude" />
              </div>

              {/* Time range dropdown */}
              <div className="relative inline-block" ref={filterRef} onKeyDown={handleFilterKeyDown}>
                <button
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={filterOpen}
                  aria-label={`Time range: ${RANGE_LABELS[range]}`}
                  onClick={() => setFilterOpen(o => !o)}
                  className="flex items-center gap-2 font-[var(--font-body)] text-[13px] font-medium text-[var(--color-text-primary)] bg-[var(--color-surface)] border border-black/9 rounded-full px-[14px] py-[7px] cursor-pointer shadow-[0_1px_4px_rgba(0,0,0,0.06)] transition-[box-shadow,border-color] duration-200 hover:shadow-[0_2px_8px_rgba(0,0,0,0.10)] hover:border-black/15 focus-visible:outline-none focus-visible:border-[var(--color-accent-blue)] focus-visible:shadow-[0_0_0_3px_rgba(0,113,227,0.15)]"
                >
                  <span>{RANGE_LABELS[range]}</span>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className={`text-[var(--color-text-muted)] shrink-0 transition-transform duration-200 ${filterOpen ? 'rotate-180' : ''}`}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                {filterOpen && (
                  <ul
                    role="listbox"
                    aria-label="Select time range"
                    className="absolute top-[calc(100%+4px)] left-0 bg-[var(--color-surface)] border border-black/9 rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.12)] list-none p-1 min-w-[140px] z-100 [animation:var(--animate-menu-in)]"
                  >
                    {(Object.keys(RANGE_LABELS) as TimeRange[]).map((r) => (
                      <li key={r} role="presentation">
                        <button
                          type="button"
                          role="option"
                          aria-selected={range === r}
                          onClick={() => { setRange(r); setFilterOpen(false); }}
                          className={`w-full text-left font-[var(--font-body)] text-[13px] font-medium rounded-lg px-3 py-2 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_2px_var(--color-accent-blue)] ${
                            range === r
                              ? 'bg-[var(--color-accent-blue-subtle)] text-[var(--color-accent-blue)]'
                              : 'text-[var(--color-text-primary)] hover:bg-black/5'
                          }`}
                        >
                          {RANGE_LABELS[r]}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Artists */}
            <section className="flex flex-col gap-[10px] w-full">
              <h2 className="font-[var(--font-body)] text-[11px] font-semibold tracking-[0.8px] uppercase text-[var(--color-text-muted)] px-0.5">
                Top Artists
              </h2>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-[10px] w-full sm:grid-cols-3 sm:gap-2">
                {artists.map((a, i) => (
                  <ArtistCard key={a.id} artist={a} rank={i + 1} />
                ))}
              </div>
            </section>

            {/* Tracks */}
            <section className="flex flex-col gap-[10px] w-full">
              <h2 className="font-[var(--font-body)] text-[11px] font-semibold tracking-[0.8px] uppercase text-[var(--color-text-muted)] px-0.5">
                Top Tracks
              </h2>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-[10px] w-full sm:grid-cols-3 sm:gap-2">
                {tracks.map((t, i) => (
                  <TrackCard key={t.id} track={t} rank={i + 1} />
                ))}
              </div>
            </section>

          </div>
        )}
      </main>
    </div>
  );
}
