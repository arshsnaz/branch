# Railway Deployment Guide

## 🚂 Deploying Branch CS Messaging to Railway

This guide will help you deploy the Branch CS Messaging application to Railway.

---

## Prerequisites

- GitHub account
- Railway account (sign up at https://railway.app)
- Git installed locally

---

## Step 1: Prepare for GitHub

### 1.1 Initialize Git Repository (if not already done)

```powershell
cd C:\Users\Abubakar\Desktop\Branch
git init
git add .
git commit -m "Initial commit - Branch CS Messaging App"
```

### 1.2 Create GitHub Repository

1. Go to https://github.com/new
2. Create a new repository (e.g., `branch-cs-messaging`)
3. **DO NOT** initialize with README (you already have one)
4. Copy the repository URL

### 1.3 Push to GitHub

```powershell
git remote add origin https://github.com/YOUR_USERNAME/branch-cs-messaging.git
git branch -M main
git push -u origin main
```

---

## Step 2: Deploy Backend to Railway

### 2.1 Create Railway Project

1. Go to https://railway.app/dashboard
2. Click **"New Project"**
3. Select **"Deploy from GitHub repo"**
4. Connect your GitHub account if not already connected
5. Select your `branch-cs-messaging` repository

### 2.2 Configure Backend Service

Railway will automatically detect your Node.js project. Configure it:

**Environment Variables:**
Go to your service → **Variables** tab and add:

```
NODE_ENV=production
PORT=${{PORT}}
FRONTEND_URL=*
```

**Note:** Railway will automatically set the `PORT` variable. The `${{PORT}}` syntax tells Railway to use its assigned port.

### 2.3 Root Directory Configuration

Since your backend is in a subdirectory:

1. Go to **Settings** tab
2. Under **Service** section
3. Set **Root Directory** to: `backend`
4. Click **Save**

### 2.4 Deploy

Railway will automatically deploy. Wait for the build to complete.

**Your backend URL will be:** `https://YOUR-APP-NAME.up.railway.app`

---

## Step 3: Test Backend Deployment

Once deployed, test the backend:

```powershell
# Replace with your actual Railway URL
$backendUrl = "https://YOUR-APP-NAME.up.railway.app"

# Test health endpoint
Invoke-RestMethod -Uri "$backendUrl/health"

# Test messages endpoint
Invoke-RestMethod -Uri "$backendUrl/api/messages"
```

You should see:
- Health check returns: `{"status":"ok",...}`
- Messages endpoint returns: 100+ customer messages from CSV

---

## Step 4: Frontend Deployment Options

### Option A: Deploy Frontend to Railway (Recommended)

**Why?** Everything on Railway, easier management.

1. In Railway dashboard, click **"New Service"**
2. Select **"Deploy from GitHub repo"**
3. Choose the same repository
4. Configure:
   - **Root Directory:** `frontend`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npx serve -s dist -l $PORT`

**Environment Variables:**
```
VITE_API_URL=https://YOUR-BACKEND-URL.up.railway.app
```

5. Add this dependency to `frontend/package.json`:
   ```json
   "serve": "^14.2.1"
   ```

### Option B: Deploy Frontend to Vercel

**Why?** Better for static sites, free tier, global CDN.

1. Go to https://vercel.com
2. Import your GitHub repository
3. Configure:
   - **Framework Preset:** Vite
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Environment Variable:** `VITE_API_URL=https://YOUR-BACKEND-URL.up.railway.app`

4. Deploy

### Option C: Deploy Frontend to Netlify

Similar to Vercel, great for static sites.

---

## Step 5: Update Frontend API Configuration

If using separate frontend deployment, update `frontend/src/api.js`:

```javascript
// Replace the API_BASE logic with:
const API_BASE = import.meta.env.VITE_API_URL || 
                 (window.location.hostname === 'localhost' 
                   ? 'http://localhost:3001' 
                   : 'https://YOUR-BACKEND-URL.up.railway.app');
```

---

## Important Notes

### Database Persistence

⚠️ **Railway uses ephemeral storage** - the SQLite database will reset on each deploy!

**Solutions:**

1. **Quick Fix (Demo):** Database reloads from CSV automatically ✅
   - Your app already does this on startup
   - Good for demos and testing

2. **Production Fix:** Use Railway's PostgreSQL
   - Add PostgreSQL plugin in Railway
   - Update database.js to use PostgreSQL instead of SQLite
   - Requires code changes

### CORS Configuration

The backend is now configured to accept requests from any origin (`*`) in production. For better security, update the `FRONTEND_URL` environment variable with your actual frontend URL:

```
FRONTEND_URL=https://your-frontend.vercel.app
```

### CSV Data Location

Ensure `data/customer_messages.csv` is committed to Git:
```powershell
git add data/customer_messages.csv
git commit -m "Add customer messages CSV"
git push
```

---

## Troubleshooting

### Build Fails: "Cannot find module"

**Solution:** Make sure all dependencies are in `dependencies`, not `devDependencies`:

```powershell
cd backend
npm install --save-prod
```

### Database Not Loading

**Check Railway logs:**
1. Go to Railway dashboard
2. Click your service
3. Go to **Deployments** tab
4. Click latest deployment
5. View logs for errors

Look for: `"📥 Loading customer messages from CSV..."`

### CORS Errors

**Update backend environment variable:**
```
FRONTEND_URL=https://your-actual-frontend-url.com
```

### Port Already in Use

Railway automatically assigns ports. Make sure your code uses `process.env.PORT`:
```javascript
const PORT = process.env.PORT || 3001;
```
✅ Your code already does this!

---

## Deployment Checklist

Before deploying, verify:

- [x] `.gitignore` excludes `node_modules`, `.env`, `*.db`
- [x] `package.json` has correct start scripts
- [x] Backend uses `process.env.PORT`
- [x] CORS configured for production
- [x] CSV file is committed to Git
- [x] No hardcoded localhost URLs
- [x] Environment variables documented
- [x] Railway configuration files present

---

## Quick Deploy Summary

```bash
# 1. Push to GitHub
git add .
git commit -m "Ready for Railway deployment"
git push

# 2. Railway Backend
- New Project → GitHub repo
- Root Directory: backend
- Add env vars: NODE_ENV=production, FRONTEND_URL=*
- Deploy ✅

# 3. Frontend (Choose one)
- Railway: Root Directory: frontend
- Vercel: Import repo, set root to frontend
- Netlify: Import repo, set base to frontend

# 4. Update frontend with backend URL
# 5. Test deployment
```

---

## Your Deployment is Ready! 🚀

All necessary configuration files have been added:
- ✅ `railway.json` - Railway configuration
- ✅ `Procfile` - Process definition
- ✅ `nixpacks.toml` - Build configuration
- ✅ CORS configured for production
- ✅ Environment variables set up

**Next step:** Push to GitHub and follow the steps above!
