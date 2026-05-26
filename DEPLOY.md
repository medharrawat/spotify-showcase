# Vercel Deployment (Direct)

## Pre-deployment

- [x] Build passes locally (`npm run build`)
- [ ] You have your `SPOTIFY_REFRESH_TOKEN` from running `server/get-token.js`

## Deploy with Vercel CLI

1. **Install Vercel CLI** (if not already installed)
   ```bash
   npm i -g vercel
   ```

2. **Deploy from project root**
   ```bash
   cd spotify-showcase
   vercel
   ```
   
   Follow prompts:
   - Set up and deploy? **Y**
   - Which scope? (select your account)
   - Link to existing project? **N**
   - Project name? (press enter for default)
   - Directory? **./spotify-showcase** or just **.** if already in the folder
   - Override settings? **N**

3. **Add environment variables**
   
   After first deploy, run:
   ```bash
   vercel env add SPOTIFY_CLIENT_ID
   vercel env add SPOTIFY_CLIENT_SECRET
   vercel env add SPOTIFY_REFRESH_TOKEN
   ```
   
   Paste each value when prompted. Select **Production** for all.

4. **Redeploy with env vars**
   ```bash
   vercel --prod
   ```

5. **Update Spotify App Settings**
   
   In your [Spotify Dashboard](https://developer.spotify.com/dashboard):
   - Go to your app → Edit Settings → Redirect URIs
   - Add: `https://your-vercel-url.vercel.app/api/callback`
   - Click Save

## Test Deployment

- Visit `https://your-domain.vercel.app/` — should show your listening card
- Visit `https://your-domain.vercel.app/top` — should show top picks with filter

## Embed in Portfolio

```html
<iframe 
  src="https://your-domain.vercel.app/" 
  width="300" 
  height="160" 
  frameborder="0"
  style="border-radius: 14px; overflow: hidden; background: transparent;"
></iframe>
```

## Update Deployment

Just run from the project folder:
```bash
vercel --prod
```

## Troubleshooting

**"Token refresh failed"**
- Check env vars: `vercel env ls`
- Re-add if missing: `vercel env add SPOTIFY_REFRESH_TOKEN`

**"Couldn't load data"**
- Check logs: `vercel logs <deployment-url>`
- Verify redirect URI matches your Vercel domain

**Card not updating**
- Widget polls every 10 seconds
- Check Network tab for `/api/now-playing` calls
