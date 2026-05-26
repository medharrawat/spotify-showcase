import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="fixed top-5 left-1/2 -translate-x-1/2 z-100 flex items-center gap-1 px-[10px] py-2 bg-white/82 backdrop-blur-2xl backdrop-saturate-180 border border-black/8 rounded-full shadow-[0_2px_16px_rgba(0,0,0,0.08)] w-max max-w-[calc(100vw-40px)]">
      <div className="flex items-center gap-[7px] text-sm font-semibold text-[var(--color-text-primary)] font-[var(--font-body)] px-[10px] pl-[6px] py-1 border-r border-black/8 mr-0.5">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="12" fill="#1DB954" />
          <path
            d="M17.25 16.5a.75.75 0 01-.41-.12C14.6 14.9 11.5 14.5 7.8 15.3a.75.75 0 01-.3-1.47c4.1-.87 7.55-.42 10.17 1.26a.75.75 0 01-.42 1.41zm1.5-3.25a.94.94 0 01-.52-.16C15.6 11.2 11.5 10.7 7.3 11.7a.94.94 0 01-.38-1.84c4.7-1.1 9.3-.55 12.8 1.7a.94.94 0 01-.52 1.69zm.17-3.38C15.2 7.5 9.8 7.3 6.3 8.3a1.13 1.13 0 01-.6-2.17C9.7 4.9 15.7 5.1 19.7 7.7a1.13 1.13 0 01-1.13 1.17z"
            fill="white"
          />
        </svg>
        <span>Medha's Spotify</span>
      </div>

      <div className="flex gap-0.5">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `font-[var(--font-body)] text-[13px] font-medium px-[14px] py-[6px] rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[var(--color-accent-blue)] focus-visible:outline-offset-2 ${
              isActive
                ? 'text-[var(--color-text-primary)] bg-black/7 font-semibold'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-black/5'
            }`
          }
        >
          Listening
        </NavLink>
        <NavLink
          to="/top"
          className={({ isActive }) =>
            `font-[var(--font-body)] text-[13px] font-medium px-[14px] py-[6px] rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[var(--color-accent-blue)] focus-visible:outline-offset-2 ${
              isActive
                ? 'text-[var(--color-text-primary)] bg-black/7 font-semibold'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-black/5'
            }`
          }
        >
          Top Picks
        </NavLink>
      </div>
    </nav>
  );
}
