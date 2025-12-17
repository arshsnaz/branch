# Railway Deployment Guide

## Quick Deploy to Railway

### Prerequisites
- Railway account (free tier available at https://railway.app)
- GitHub account with your repo pushed
- OR Railway CLI installed locally

---

## Method 1: Deploy from GitHub (Recommended)

### Step 1: Prepare GitHub Repository
```bash
# From project root
git add .
git commit -m "Ready for Railway deployment"
git push origin main
```

### Step 2: Create Railway Project
1. Go to https://railway.app/dashboard
2. Click **New Project**
3. Select **Deploy from GitHub**
4. Authorize Railway with your GitHub account
5. Select your repository: `branch-cs-messaging` (or your repo name)

### Step 3: Configure Service Settings
1. After repo is connected, Railway creates a service
2. Click the service → go to **Settings**
3. Configure:
   - **Root Directory**: `backend`
   - **Start Command**: `npm start` (should be auto-detected)
   - **Environment**: Add variable:
     - Key: `NODE_ENV`
     - Value: `production`

### Step 4: Deploy & Access
1. Push a commit to GitHub (or manually redeploy in Railway)
2. Wait for build & deployment (~2-3 minutes)
3. Get URL from Railway dashboard
4. Visit `https://your-railway-domain.app`

---

## Method 2: Railway CLI (Local Deployment)

### Step 1: Install Railway CLI
```bash
npm install -g railway
```

### Step 2: Login
```bash
railway login
```
This opens a browser to authenticate.

### Step 3: Initialize & Deploy
```bash
cd C:\Users\Abubakar\Desktop\Branch
railway init
```
- Select "Create new project"
- Give it a name: `branch-cs-messaging`
- Railway auto-detects `package.json` in `backend/`

### Step 4: Deploy
```bash
railway up
```
- Uploads your project
- Detects Node.js
- Builds and starts the service

### Step 5: Configure (if needed)
```bash
railway link  # Link to existing project
railway variables set NODE_ENV=production
railway config
```

### Step 6: View Logs & URL
```bash
railway logs   # Stream logs
railway open   # Open in browser
```

---

## What Happens During Deployment

### Build Process (Railway)
1. **Detects Node.js** from `backend/package.json`
2. **Runs `npm install`** in backend/
3. **Runs `postinstall` hook**:
   - `cd ../frontend && npm install && npm run build`
   - Builds React frontend → `frontend/dist/`
4. **Server starts**: `npm start` runs `node src/server.js`

### On Startup
1. ✅ Express server starts on Railway's assigned port
2. ✅ Database initializes and loads CSV data (100 messages)
3. ✅ Backend serves:
   - API endpoints at `/api/*`
   - Frontend SPA at `/` (from `dist/` folder)
   - Static assets from `dist/assets/`
4. ✅ Socket.IO ready for real-time connections

---

## Environment Variables (Railway)

### Required
- `NODE_ENV=production` (recommended)

### Optional (Auto-Detected)
- `PORT` (Railway assigns automatically; defaults to 3001)
- `FRONTEND_URL` (if you need custom CORS; defaults to same origin)

### Add Variables in Railway Dashboard
```
Project → Service → Variables
Add: NODE_ENV = production
```

---

## Database & Data

### SQLite File Persistence
- Database file: `backend/data/database.db`
- Stored on Railway's file system
- Persists between restarts (with Railway volumes enabled)

### Auto-Load CSV Data
- On first startup, backend loads `data/customer_messages.csv`
- 100 real Branch customer messages
- Includes: urgency scoring, canned responses, agent replies

### Database Backup
To backup your database from Railway:
```bash
railway connect
# OR use Railway CLI plugin:
railway files get backend/data/database.db
```

---

## Testing Your Deployment

### After Deploy
1. Visit your Railway URL: `https://your-app.railway.app`
2. You should see the Branch CS Agent Portal

### API Endpoints (available)
```bash
# Health check
curl https://your-app.railway.app/health

# Get all messages
curl https://your-app.railway.app/api/messages

# Search
curl https://your-app.railway.app/api/messages/search?q=urgent
```

### Frontend Test
- Navigate to https://your-app.railway.app
- Try searching messages
- Select a message
- Send a reply
- Open 2 browser tabs to test real-time updates

---

## Troubleshooting

### Build Fails: "frontend not found"
**Cause**: Root directory not set to `backend`
**Fix**: 
```bash
railway config
# Set: Root Directory = backend
railway redeploy
```

### Port 3001 Error
**Cause**: Railway assigns a different port
**Fix**: 
- Railway sets `PORT` environment variable
- Backend uses `process.env.PORT || 3001`
- Should auto-detect; if not:
  ```bash
  railway variables set PORT=3000
  ```

### Frontend Not Loading / 404
**Cause**: Frontend build didn't run
**Fix**: Check build logs
```bash
railway logs
# Look for "built in X.XXs" in Vite output
```

### Database Empty on Restart
**Cause**: SQLite file not persisted
**Fix**: Railway volumes should auto-persist; if not, request volume support

### CORS / Socket.IO Connection Issues
**Cause**: Production origin mismatch
**Fix**: Already fixed! Frontend now uses `window.location.origin`
```javascript
// frontend/src/api.js
const API_BASE = isDev ? 'http://localhost:3001' : window.location.origin;
```

---

## Cost Estimate (Railway)

**Free Tier**: $5/month free credit
- Sufficient for development & small demos
- Includes: 512 MB RAM, 1 GB storage

**Paid**: Pay-as-you-go ($5+ usage)
- No monthly minimum
- Scale automatically

---

## Next Steps

1. **Push to GitHub**
   ```bash
   git push origin main
   ```

2. **Deploy via Railway GitHub Integration** (easiest)
   - Follow Method 1 above

3. **Share Your URL**
   - Get live URL from Railway dashboard
   - Works like: `https://branch-cs-messaging-prod.railway.app`

4. **Monitor Logs**
   ```bash
   railway logs -f  # Stream logs
   ```

---

## Advanced: Custom Domain

To add a custom domain (e.g., `messaging.yourdomain.com`):
1. Go to Railway Service → Settings → Domains
2. Add custom domain
3. Update DNS records (CNAME) at your registrar
4. Railway auto-provisions SSL certificate

---

## Quick Reference

| Task | Command |
|------|---------|
| Deploy | `railway up` or GitHub auto-deploy |
| View logs | `railway logs -f` |
| Set variable | `railway variables set KEY=value` |
| Redeploy | `railway redeploy` |
| View config | `railway config` |
| Connect shell | `railway connect` |
| Get URL | `railway open` |
| Stop service | `railway down` |

---

**Status**: ✅ Ready to Deploy to Railway
**Last Updated**: December 17, 2025
