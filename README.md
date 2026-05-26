# Spotify Showcase

A personal Spotify dashboard showing what I'm currently listening to and my top artists and tracks over time. Built to embed on my portfolio.

**Live:** [spotify-showcase-v2.vercel.app](https://spotify-showcase-v2.vercel.app/top)

---

## What it does

**Now Playing** — shows the currently playing track with a live progress bar and animated sound bars. Falls back to the most recently played track when nothing is active. Polls every 10 seconds.

**Top Picks** — lists top artists and tracks across three time ranges: last 4 weeks, last 6 months, and all time. Data comes from the Spotify API via a small Express server that handles token refresh automatically.

---

## Stack

| Layer | Tech |
|---|---|
| Frontend | React 19, Vite 8, TypeScript, Tailwind CSS v4 |
| Backend | Node.js, Express 5 |
| Auth | Spotify OAuth 2.0 (refresh token flow) |
| Deploy | Vercel (frontend) + Vercel Serverless (API routes in `/api`) |

---

## Project structure

```
spotify-showcase/
├── api/                    # Vercel serverless functions (production)
│   ├── now-playing.js
│   ├── recent.js
│   ├── top-artists.js
│   └── top-tracks.js
├── server/                 # Local Express server (development)
│   ├── index.js
│   ├── get-token.js        # One-time OAuth helper
│   └── .env                # Local secrets (not committed)
└── src/
    ├── components/
    │   └── Navbar.tsx
    ├── pages/
    │   ├── NowPlaying.tsx  # Currently playing widget
    │   └── Top.tsx         # Top artists + tracks page
    ├── api.ts              # Typed fetch helpers
    ├── App.tsx
    └── index.css           # Tailwind entry point + design tokens + keyframes
```

---

## Running locally

**1. Get a Spotify refresh token**

Create an app at [developer.spotify.com](https://developer.spotify.com/dashboard), add `http://127.0.0.1:3001/callback` as a redirect URI, then run:

```bash
node server/get-token.js <YOUR_CLIENT_ID> <YOUR_CLIENT_SECRET>
```

Open the printed URL in your browser. After authorizing, your refresh token will appear in the terminal.

**2. Set up server environment**

```bash
# server/.env
SPOTIFY_CLIENT_ID=your_client_id
SPOTIFY_CLIENT_SECRET=your_client_secret
SPOTIFY_REFRESH_TOKEN=your_refresh_token
```

**3. Start the dev server and frontend**

```bash
# Terminal 1 — API server
cd server && node index.js

# Terminal 2 — Frontend
npm install
npm run dev
```

The frontend proxies `/api` requests to `http://localhost:3001` in development.

---

## Design notes

- Tailwind CSS v4 with a `@theme` block in `index.css` as the single source of truth for colors, fonts, and custom animations — no hardcoded values in components
- Skeleton loading states match the card layout to prevent layout shift on first load
- All interactive elements have hover, focus-visible, and keyboard states
- The Now Playing widget is embeddable as an iframe (CSP headers in `vercel.json` allow framer.website)
