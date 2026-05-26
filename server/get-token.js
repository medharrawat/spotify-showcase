/**
 * Run this ONCE to get your refresh token.
 * Usage: node get-token.js
 */

const http = require('http');
const fetch = require('node-fetch');
require('dotenv').config();

// Support both env file and direct CLI args: node get-token.js <clientId> <clientSecret>
const CLIENT_ID = process.argv[2] || process.env.SPOTIFY_CLIENT_ID;
const CLIENT_SECRET = process.argv[3] || process.env.SPOTIFY_CLIENT_SECRET;

// Must match exactly what you added in the Spotify dashboard
const REDIRECT_URI = 'http://127.0.0.1:3001/callback';

if (!CLIENT_ID || CLIENT_ID === 'your_client_id_here') {
  console.error('\n  ERROR: Client ID not found.');
  console.error('  Run with: node get-token.js <YOUR_CLIENT_ID> <YOUR_CLIENT_SECRET>\n');
  process.exit(1);
}
if (!CLIENT_SECRET || CLIENT_SECRET === 'your_client_secret_here') {
  console.error('\n  ERROR: Client Secret not found.');
  console.error('  Run with: node get-token.js <YOUR_CLIENT_ID> <YOUR_CLIENT_SECRET>\n');
  process.exit(1);
}

const SCOPES = [
  'user-read-currently-playing',
  'user-read-playback-state',
  'user-read-recently-played',
  'user-top-read',
].join(' ');

const authUrl =
  'https://accounts.spotify.com/authorize?' +
  new URLSearchParams({
    client_id: CLIENT_ID,
    response_type: 'code',
    redirect_uri: REDIRECT_URI,
    scope: SCOPES,
  });

console.log('\n---------------------------------------------------------');
console.log('  Make sure your Spotify app has this Redirect URI saved:');
console.log('  http://127.0.0.1:3001/callback');
console.log('  (Dashboard > your app > Edit Settings > Redirect URIs)');
console.log('---------------------------------------------------------');
console.log('\n  Then open this URL in your browser:\n');
console.log('  ' + authUrl + '\n');

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://127.0.0.1:3001');
  if (url.pathname !== '/callback') {
    res.end('');
    return;
  }

  const code = url.searchParams.get('code');
  const error = url.searchParams.get('error');

  if (error || !code) {
    const msg = 'Auth failed: ' + (error || 'no code returned');
    console.error('\n  ERROR: ' + msg);
    res.end(msg);
    server.close();
    return;
  }

  try {
    const tokenRes = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization:
          'Basic ' +
          Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64'),
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        redirect_uri: REDIRECT_URI,
      }),
    });

    const data = await tokenRes.json();

    if (data.error) {
      const msg = 'Token error: ' + data.error + ' - ' + data.error_description;
      console.error('\n  ERROR: ' + msg);
      res.end(msg);
      server.close();
      return;
    }

    console.log('\n  Success! Copy this line into your server/.env:\n');
    console.log('  SPOTIFY_REFRESH_TOKEN=' + data.refresh_token + '\n');

    res.end(
      '<html><body style="font-family:-apple-system,sans-serif;padding:48px;background:#000;color:#fff">' +
        '<h2 style="color:#1DB954">Got your token!</h2>' +
        '<p>Check your terminal and copy the SPOTIFY_REFRESH_TOKEN into server/.env</p>' +
        '<p style="color:rgba(255,255,255,0.4)">You can close this tab.</p>' +
        '</body></html>'
    );
  } catch (err) {
    console.error('\n  ERROR: ' + err.message);
    res.end('Error: ' + err.message);
  }

  server.close();
});

server.listen(3001, '127.0.0.1', () => {
  console.log('  Waiting for Spotify to redirect to http://127.0.0.1:3001/callback ...\n');
});
