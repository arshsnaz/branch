# 🚀 Railway Deployment - Pre-Flight Checklist

## ✅ Configuration Files Added

All Railway deployment files have been created and configured:

- ✅ **railway.json** - Railway-specific configuration
- ✅ **Procfile** - Process start command
- ✅ **nixpacks.toml** - Build configuration for Railway
- ✅ **RAILWAY_DEPLOYMENT.md** - Complete deployment guide

## ✅ Backend Ready for Deployment

### Files Updated:
- ✅ **server.js** - CORS configured for production (accepts all origins)
- ✅ **.env.example** - Production environment template
- ✅ **package.json** - Correct start script: `node src/server.js`

### Configuration:
- ✅ Port uses `process.env.PORT` (Railway requirement)
- ✅ CORS allows wildcard origin for easy deployment
- ✅ CSV auto-loads on startup (no manual data loading needed)
- ✅ Database initialization happens automatically

## ✅ Frontend Ready for Deployment

### Files Updated:
- ✅ **package.json** - Added `start` script for Railway
- ✅ **api.js** - Dynamic API URL based on environment

### Configuration:
- ✅ Vite build command configured
- ✅ API URL detection (localhost vs production)
- ✅ Socket.IO connection adapts to environment

## 🎯 What Changed for Railway

### Backend Changes:
```javascript
// BEFORE
cors: { origin: 'http://localhost:5173' }

// AFTER  
cors: { origin: process.env.FRONTEND_URL || '*' }
```

### Why These Changes:
1. **Wildcard CORS** - Allows deployment without knowing frontend URL first
2. **Environment variables** - Railway-friendly configuration
3. **Port flexibility** - Uses Railway's assigned port
4. **Auto-loading data** - CSV loads automatically (no manual steps)

## 📋 Pre-Deployment Checklist

### Before Pushing to GitHub:

- [ ] **Git initialized** in project folder
- [ ] **All changes committed** to Git
- [ ] **CSV file included** in repository (`data/customer_messages.csv`)
- [ ] **node_modules excluded** (check .gitignore)
- [ ] **Environment files excluded** (.env files not committed)
- [ ] **Database files excluded** (*.db files not in Git)

### Verify Files:
```powershell
# Check what will be committed
git status

# Should NOT see:
# - node_modules/
# - .env
# - *.db files

# SHOULD see:
# - data/customer_messages.csv
# - railway.json
# - Procfile
# - nixpacks.toml
```

## 🚂 Railway Deployment Steps

### 1. Push to GitHub
```bash
git add .
git commit -m "Ready for Railway deployment"
git push origin main
```

### 2. Create Railway Project
1. Go to https://railway.app
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Choose your repository

### 3. Configure Backend Service

**Root Directory:** `backend`

**Environment Variables:**
```
NODE_ENV=production
PORT=${{PORT}}
FRONTEND_URL=*
```

### 4. Deploy & Test
Wait for build to complete, then test:
```powershell
# Test health endpoint
Invoke-RestMethod -Uri "https://YOUR-APP.up.railway.app/health"

# Test messages
Invoke-RestMethod -Uri "https://YOUR-APP.up.railway.app/api/messages"
```

## ⚠️ Important Notes

### Database Behavior
- ✅ SQLite database will **reset on each deploy** (Railway uses ephemeral storage)
- ✅ CSV data **auto-loads** on every startup (no data loss for demo)
- ⚠️ Agent replies **won't persist** between deploys
- 💡 **For production:** Switch to Railway's PostgreSQL add-on

### What to Expect:
1. **First deploy:** May take 3-5 minutes to build
2. **Logs will show:** "📥 Loading customer messages from CSV..."
3. **Then:** "✅ Loaded 100 customer messages..."
4. **Finally:** "🚀 Server running on http://0.0.0.0:XXXX"

### Common Issues & Fixes:

**Build fails:**
- Check that `backend/package.json` has all dependencies
- Verify Node.js version compatibility

**CORS errors:**
- Update `FRONTEND_URL` environment variable with your frontend domain
- Or keep as `*` for demo/testing

**No messages showing:**
- Check Railway logs for CSV loading message
- Verify `data/customer_messages.csv` is in Git repository

## 🎉 Success Indicators

Your deployment is successful when:
- ✅ Build completes without errors
- ✅ Health check returns `{"status":"ok"}`
- ✅ `/api/messages` returns 100+ messages
- ✅ Logs show: "Loaded 100 customer messages from real Branch data"
- ✅ Socket.IO connections work (check logs for "Agent connected")

## 📱 Next Steps After Backend Deploys

1. **Note your backend URL**: `https://your-app.up.railway.app`
2. **Test all endpoints** with Postman or curl
3. **Deploy frontend** (Railway, Vercel, or Netlify)
4. **Update frontend** environment variables with backend URL
5. **Test full application** end-to-end

## 🛠️ Optional: Frontend Deployment

### Option 1: Railway Frontend Service
- Root Directory: `frontend`
- Build: `npm run build`
- Start: `npm run start`
- Env: `VITE_API_URL=<backend-url>`

### Option 2: Vercel (Recommended for frontend)
- Framework: Vite
- Root: `frontend`
- Build: `npm run build`
- Output: `dist`
- Env: `VITE_API_URL=<backend-url>`

---

## ✅ Your Project is READY for Railway!

All configuration is complete. Just:
1. Push to GitHub
2. Connect to Railway
3. Deploy!

Good luck! 🚀
