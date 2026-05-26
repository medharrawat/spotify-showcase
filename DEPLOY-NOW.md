# Deploy to Vercel Right Now

## Step 1: Deploy

From the `spotify-showcase` folder:

```bash
npx vercel
```

When prompted:
- **Set up and deploy?** → Y
- **Which scope?** → (select your account)
- **Link to existing project?** → N
- **Project name?** → (press enter)
- **Directory?** → (press enter, should be `.`)
- **Override settings?** → N

Copy the deployment URL it gives you (e.g., `https://spotify-showcase-xyz.vercel.app`)

## Step 2: Add Environment Variables

```bash
npx vercel env add SPOTIFY_CLIENT_ID
```
Paste your client ID, select **Production**, press enter.

```bash
npx vercel env add SPOTIFY_CLIENT_SECRET
```
Paste your **correct** client secret from Spotify dashboard, select **Production**, press enter.

```bash
npx vercel env add SPOTIFY_REFRESH_TOKEN
```
Paste: `AQDJgiNsEjhNokn0cDBAbtb4g-Z29qg_xOtn7RDKHbmkLWdbrvfB2HdpSy7VkxMqvnJ27oNCkxuHgDh8kBZf2Vbek63pd8naR22ClkkJTzkcTjFAxd5IZoAoQS1WG8hYsWU`
Select **Production**, press enter.

## Step 3: Deploy with Env Vars

```bash
npx vercel --prod
```

## Step 4: Update Spotify Redirect URI

Go to [Spotify Dashboard](https://developer.spotify.com/dashboard):
- Your app → Edit Settings → Redirect URIs
- Add: `https://your-vercel-url.vercel.app/api/callback`
- Save

## Done!

Your widget is live at:
- **Embeddable card**: `https://your-vercel-url.vercel.app/`
- **Top picks page**: `https://your-vercel-url.vercel.app/top`

Test it — if you see "internal server error", double-check your client secret is correct in Vercel dashboard (Settings → Environment Variables).
