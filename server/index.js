const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
app.use(cors());

// For Vercel, env vars come from dashboard; for local, from .env or CLI args
const CLIENT_ID = process.argv[2] || process.env.SPOTIFY_CLIENT_ID;
const CLIENT_SECRET = process.argv[3] || process.env.SPOTIFY_CLIENT_SECRET;
let REFRESH_TOKEN = process.argv[4] || process.env.SPOTIFY_REFRESH_TOKEN;

// ─── Token management ─────────────────────────────────────────────────────────

let accessToken = null;
let tokenExpiry = 0;

async function getAccessToken() {
  if (accessToken && Date.now() < tokenExpiry - 60_000) {
    return accessToken;
  }

  const res = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization:
        'Basic ' +
        Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64'),
    },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: REFRESH_TOKEN,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Token refresh failed: ${text}`);
  }

  const data = await res.json();
  accessToken = data.access_token;
  tokenExpiry = Date.now() + data.expires_in * 1000;

  if (data.refresh_token) {
    REFRESH_TOKEN = data.refresh_token;
  }

  return accessToken;
}

async function spotifyFetch(endpoint) {
  const token = await getAccessToken();
  const res = await fetch(`https://api.spotify.com/v1${endpoint}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (res.status === 204) return null;
  if (!res.ok) throw new Error(`Spotify API ${res.status}: ${endpoint}`);
  return res.json();
}

// ─── Routes ───────────────────────────────────────────────────────────────────

app.get('/api/now-playing', async (req, res) => {
  try {
    const data = await spotifyFetch('/me/player/currently-playing');
    res.json(data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/recent', async (req, res) => {
  try {
    const data = await spotifyFetch('/me/player/recently-played?limit=10');
    res.json(data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/top-artists', async (req, res) => {
  const range = ['short_term', 'medium_term', 'long_term'].includes(req.query.range)
    ? req.query.range
    : 'medium_term';
  try {
    const data = await spotifyFetch(`/me/top/artists?limit=5&time_range=${range}`);
    res.json(data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/top-tracks', async (req, res) => {
  const range = ['short_term', 'medium_term', 'long_term'].includes(req.query.range)
    ? req.query.range
    : 'medium_term';
  try {
    const data = await spotifyFetch(`/me/top/tracks?limit=5&time_range=${range}`);
    res.json(data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/health', (req, res) => res.json({ ok: true }));

// ─── Export for Vercel serverless + local dev ─────────────────────────────────

module.exports = app;

// Local dev server
if (require.main === module) {
  const PORT = process.env.PORT || 3001;
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}
