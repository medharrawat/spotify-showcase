// Top artists endpoint
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  // Cache for 5 minutes since top artists don't change frequently
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    const CLIENT_ID = process.env.SPOTIFY_CLIENT_ID;
    const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET;
    const REFRESH_TOKEN = process.env.SPOTIFY_REFRESH_TOKEN;

    const url = new URL(req.url, `https://${req.headers.host}`);
    const range = ['short_term', 'medium_term', 'long_term'].includes(url.searchParams.get('range'))
      ? url.searchParams.get('range')
      : 'medium_term';

    // Get access token
    const auth = btoa(`${CLIENT_ID}:${CLIENT_SECRET}`);
    const tokenRes = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization: `Basic ${auth}`,
      },
      body: `grant_type=refresh_token&refresh_token=${REFRESH_TOKEN}`,
    });

    if (!tokenRes.ok) {
      const error = await tokenRes.text();
      throw new Error(`Token refresh failed: ${error}`);
    }

    const { access_token } = await tokenRes.json();

    // Get top artists
    const spotifyRes = await fetch(`https://api.spotify.com/v1/me/top/artists?limit=5&time_range=${range}`, {
      headers: { Authorization: `Bearer ${access_token}` },
    });

    if (!spotifyRes.ok) {
      throw new Error(`Spotify API error: ${spotifyRes.status}`);
    }

    const data = await spotifyRes.json();
    return res.json(data);
  } catch (err) {
    console.error('Error:', err.message);
    return res.status(500).json({ error: err.message });
  }
}
