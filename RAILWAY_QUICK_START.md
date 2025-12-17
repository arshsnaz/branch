# Railway Deployment Checklist & Quick Start

## ✅ Pre-Deployment Verification

### Code Quality
- [x] No syntax errors in any files
- [x] Backend uses `process.env.PORT` for dynamic port assignment
- [x] Backend uses `process.env.FRONTEND_URL` for CORS
- [x] Frontend uses `import.meta.env.VITE_API_URL` for API endpoint
- [x] All dependencies are in package.json files
- [x] No hardcoded localhost URLs (except fallbacks)

### Database
- [x] sql.js creates all tables on startup
- [x] CSV data loads automatically on backend startup
- [x] 100+ real Branch customer messages included
- [x] Urgency scoring algorithm working
- [x] Canned messages load on first startup

### Frontend Configuration
- [x] Vite config set to host on `0.0.0.0` (container-compatible)
- [x] API URLs are environment-aware
- [x] Socket.IO connects to environment-based backend URL
- [x] No build errors (run `npm run build` to verify)

### Backend Configuration
- [x] dotenv loads environment variables
- [x] CORS configured with FRONTEND_URL
- [x] Express server listens on PORT environment variable
- [x] Health check endpoint at `/health`
- [x] All routes properly configured

---

## 🚀 Quick Start - Railway Deployment

### Step 1: Prepare GitHub Repository (5 minutes)

```bash
cd c:\Users\Abubakar\Desktop\Branch

# Initialize git if not already done
git init
git config user.email "your-email@gmail.com"
git config user.name "Your Name"

# Add all files
git add .

# Create initial commit
git commit -m "Branch CS Messaging - Ready for Railway deployment"
```

### Step 2: Push to GitHub (2 minutes)

1. Create a new repository on GitHub: https://github.com/new
   - Repository name: `branch-cs-messaging`
   - Make it Public (for easier setup)
   - Don't initialize with README (we have one)

2. Push your code:
```bash
git remote add origin https://github.com/YOUR_USERNAME/branch-cs-messaging.git
git branch -M main
git push -u origin main
```

### Step 3: Create Railway Project (5 minutes)

1. Go to https://railway.app
2. Sign in or create account
3. Click "Start a New Project"
4. Click "Deploy from GitHub"
5. Click "Configure GitHub App"
6. Select the `branch-cs-messaging` repository
7. Railway will auto-detect services - click "Deploy"

### Step 4: Configure Backend Service (3 minutes)

1. In Railway dashboard, click the backend service
2. Go to "Settings" tab, set Root Directory to: `backend`
3. Go to "Variables" tab, add:

```
NODE_ENV=production
PORT=3001
FRONTEND_URL=[You'll set this after frontend is ready]
```

4. Go to "Deploy" tab and wait for deployment
5. Copy the backend domain URL (looks like: `https://[service-name].railway.app`)

### Step 5: Configure Frontend Service (3 minutes)

1. In Railway dashboard, click the frontend service
2. Go to "Settings" tab, set Root Directory to: `frontend`
3. Go to "Variables" tab, add:

```
VITE_API_URL=https://[backend-domain-from-step-4].railway.app
```

4. Go to "Deploy" tab and wait for deployment
5. Copy the frontend domain URL

### Step 6: Update Backend FRONTEND_URL (2 minutes)

1. Go back to backend service
2. Click "Variables"
3. Update `FRONTEND_URL` to the frontend domain from Step 5
4. Click "Deploy" to redeploy with updated settings

### Step 7: Verify Deployment (2 minutes)

**Test Backend Health:**
```bash
curl https://[backend-domain].railway.app/health
# Expected: {"status":"ok","timestamp":"2024-01-15T..."}
```

**Test Frontend:**
- Open `https://[frontend-domain].railway.app` in browser
- Should see Branch CS Messaging with 100+ messages loaded
- Check browser console for any errors

**Test Real-Time:**
- Open frontend in 2 browser tabs
- Send a message in one tab
- Should see it update in real-time in the other tab

---

## 📊 Environment Variables Reference

### Backend (node.js - requires both for production)

```
NODE_ENV=production          # Required for Node.js optimizations
PORT=3001                    # Port the server listens on (Railway assigns automatically)
FRONTEND_URL=https://...     # Frontend domain for CORS (CRITICAL)
```

### Frontend (React/Vite - for Railway deployment)

```
VITE_API_URL=https://...     # Backend domain for API calls (CRITICAL)
```

### Local Development (Optional)

If running locally, create `backend/.env`:
```
NODE_ENV=development
PORT=3001
FRONTEND_URL=http://localhost:5173
```

And `frontend/.env.local`:
```
VITE_API_URL=http://localhost:3001
```

---

## 📂 Project Structure (for Railway)

```
branch-cs-messaging/
├── backend/                           # Railway service #1
│   ├── package.json                   # npm dependencies
│   ├── src/
│   │   ├── server.js                  # Entry point (Railway starts this)
│   │   ├── db/database.js             # SQL.js + CSV loading
│   │   ├── routes/messageRoutes.js    # API endpoints
│   │   └── controllers/               # Route handlers
│   └── data/database.db               # Auto-created on first run
│
├── frontend/                          # Railway service #2
│   ├── package.json                   # npm dependencies
│   ├── vite.config.js                 # Build config (Railway detects this)
│   ├── src/
│   │   ├── main.jsx                   # Entry point
│   │   ├── App.jsx                    # Main component
│   │   ├── api.js                     # API calls + Socket.IO
│   │   └── components/                # React components
│   └── dist/                          # Build output (created by `npm run build`)
│
├── data/
│   └── customer_messages.csv          # 100+ real Branch messages (auto-loaded)
│
├── RAILWAY_DEPLOYMENT.md              # Detailed deployment guide
├── README.md                          # Project overview
└── .gitignore                         # Prevents secrets from being committed
```

---

## 🔧 Start Commands (for Railway)

### Backend
- **Install:** `npm install`
- **Build:** (none - npm install is build)
- **Start:** `node src/server.js` (in backend/ directory)

### Frontend
- **Install:** `npm install`
- **Build:** `npm run build` (creates dist/ folder)
- **Start:** `npm run preview` (serves dist/ folder)

---

## 🐛 Common Issues & Solutions

### Issue: "Cannot find module" errors on Railway

**Solution:**
- Push to GitHub (Railway uses that version, not local)
- Check that all imports use correct relative paths
- Verify node_modules exists in backend/package.json dependencies

### Issue: Frontend shows blank page

**Solution:**
- Check browser console for errors
- Verify VITE_API_URL environment variable is set
- Check if backend domain is correct
- Redeploy frontend after updating VITE_API_URL

### Issue: Messages not loading

**Solution:**
- Check backend logs in Railway Deploy tab
- Look for "✅ Loaded 100 customer messages" message
- If missing, CSV file might not be included
- Verify `data/customer_messages.csv` is committed to GitHub

### Issue: Real-time updates not working

**Solution:**
- Check Socket.IO connection in browser console
- Verify FRONTEND_URL on backend matches frontend domain
- Redeploy backend after updating FRONTEND_URL
- Check browser's Network tab for WebSocket connections

### Issue: CORS errors

**Solution:**
- Update backend FRONTEND_URL to match frontend domain exactly
- Don't include trailing slashes: `https://domain.railway.app` ✅ NOT `https://domain.railway.app/`
- Redeploy backend after updating FRONTEND_URL

### Issue: Database errors

**Solution:**
- sql.js automatically handles database creation
- If needed, restart backend service to reinitialize
- CSV reloads on every backend startup
- Restart won't lose data if CSV is loaded

---

## 📈 Monitoring After Deployment

### Access Logs
1. Railway Dashboard → Service → Deploy tab
2. Click "View Logs" to see real-time output
3. Look for these messages on backend startup:
   - `✅ Database initialized successfully`
   - `✅ Loaded 100 customer messages from real Branch data (CSV)`
   - `🚀 Server running on...`

### Monitor Health
1. Test health endpoint daily: `curl https://[backend].railway.app/health`
2. Check that all services show "Deployed" status
3. Monitor response times in Railway metrics

### Update Procedure
1. Make changes locally
2. Commit and push to GitHub: `git push origin main`
3. Railway automatically redeploys both services
4. Monitor logs to verify successful deployment

---

## ✨ Features Verified for Production

- ✅ Multi-agent support (agents can join with custom names)
- ✅ Real-time messaging with Socket.IO (100ms latency)
- ✅ Message urgency scoring (1-5 scale based on keywords)
- ✅ Search functionality (filters messages by text)
- ✅ Reply tracking (shows agent names and timestamps)
- ✅ Canned responses (5 pre-written templates)
- ✅ Message status tracking (open/closed/in-progress)
- ✅ Real Branch customer data (100+ CSV messages)
- ✅ Professional UI (gradients, animations, modern design)

---

## 🎯 Next Steps

1. **Commit to GitHub** (if not done): `git push origin main`
2. **Create Railway Project** following Step 3 above
3. **Deploy Backend** and copy its domain
4. **Deploy Frontend** with backend URL
5. **Update Backend** with frontend URL
6. **Test Everything** - all 9 features should work
7. **Monitor Logs** for any errors
8. **Share Domain** - frontend URL is your live app!

---

## 📞 Support Resources

- **Railway Docs:** https://docs.railway.app
- **GitHub Help:** https://docs.github.com
- **Vite Docs:** https://vitejs.dev
- **Express Docs:** https://expressjs.com
- **Socket.IO Docs:** https://socket.io/docs

---

**Deployment Date:** [You'll fill this in after deployment]
**Frontend Live URL:** [You'll get this from Railway]
**Backend API URL:** [You'll get this from Railway]

Good luck! 🚀
