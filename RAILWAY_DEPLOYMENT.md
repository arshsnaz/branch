# Branch CS Messaging - Railway Deployment Guide

## 🚀 Complete Railway Deployment Setup

This guide walks you through deploying the Branch CS Messaging application on Railway using GitHub.

---

## 📋 Prerequisites

You'll need:
- ✅ GitHub account with repository access
- ✅ Railway account (free tier available at railway.app)
- ✅ GitHub repository with this code pushed
- ✅ Node.js 16+ (for local testing)

---

## 🔧 Step 1: Prepare Your Code for Railway

### 1.1 Environment Variables Setup

**Backend (.env.production)**

Create `backend/.env.production`:
```env
PORT=3001
NODE_ENV=production
FRONTEND_URL=https://your-railway-domain.railway.app
```

**Note:** Railway will automatically set `PORT` to 3000 or another value. The app respects this via `process.env.PORT`.

### 1.2 Update package.json for Production

The backend `package.json` already has the correct structure:
```json
{
  "name": "branch-cs-messaging-backend",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js",
    "ingest": "node src/scripts/ingestCSV.js"
  },
  "engines": {
    "node": ">=16.0.0"
  }
}
```

The frontend `package.json` is also ready:
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

### 1.3 Verify API URL Configuration

**File:** `frontend/src/api.js`

The file already has environment-aware URL selection:
```javascript
const isDev = window.location.hostname === 'localhost';
const API_BASE = isDev 
  ? 'http://localhost:3001' 
  : (import.meta.env.VITE_API_URL || 'https://branchinternational.up.railway.app');
const API_URL = `${API_BASE}/api`;
const SOCKET_URL = API_BASE;
```

You'll update the Railway domain name after deployment.

### 1.4 Create .env.example Files

**backend/.env.example:**
```env
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

**frontend/.env.example:**
```env
VITE_API_URL=http://localhost:3001
```

---

## 🔐 Step 2: Set Up GitHub Repository

### 2.1 Initialize Git (if not already done)

```bash
cd C:\Users\Abubakar\Desktop\Branch
git init
git add .
git commit -m "Initial commit: Branch CS Messaging App"
```

### 2.2 Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Create repository: `branch-cs-messaging`
3. Copy the repository URL

### 2.3 Push Code to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/branch-cs-messaging.git
git branch -M main
git push -u origin main
```

---

## 🚂 Step 3: Deploy Backend on Railway

### 3.1 Connect Railway to GitHub

1. Go to [railway.app](https://railway.app)
2. Sign in with GitHub
3. Click **"Create New Project"** → **"Deploy from GitHub"**
4. Authorize Railway with GitHub
5. Select your `branch-cs-messaging` repository
6. Select the **`main`** branch

### 3.2 Configure Backend Service

1. Railway will detect `package.json` in root
2. **Change root directory to `backend`:**
   - Click **Settings** in Railway
   - Set **Root Directory**: `backend`
   - Click **Save**

3. **Set Environment Variables:**
   - Go to **Variables** tab
   - Add:
     ```
     NODE_ENV=production
     PORT=$PORT (Railway sets this automatically)
     FRONTEND_URL=https://your-frontend-domain.railway.app
     ```

4. **Watch deployment:**
   - Click **Deployments** tab
   - Wait for build to complete
   - Copy the auto-generated URL (e.g., `https://branchinternational-production.up.railway.app`)

### 3.3 Test Backend Deployment

```bash
# Replace with your actual Railway URL
curl https://your-backend-url.railway.app/health
# Should return: {"status":"ok","timestamp":"..."}
```

---

## 🎨 Step 4: Deploy Frontend on Railway

### 4.1 Create Frontend Service

1. In Railway, go to your project
2. Click **"Create"** → **"GitHub Repo"**
3. Select same repository
4. Click **Continue**
5. Configure this service for `frontend`

### 4.2 Configure Frontend Service

1. **Set Root Directory to `frontend`:**
   - Click **Settings**
   - Root Directory: `frontend`
   - Save

2. **Set Build Command:**
   - Go to **Variables**
   - Add:
     ```
     BUILD_COMMAND=npm run build
     START_COMMAND=npm run preview
     ```

3. **Add Environment Variable:**
   - Add:
     ```
     VITE_API_URL=https://your-backend-url.railway.app
     ```
   - **Important:** Replace with actual backend URL from Step 3.3

4. **Watch deployment:**
   - Frontend will build and deploy
   - Copy the frontend URL

---

## 🔗 Step 5: Connect Backend and Frontend

### 5.1 Update Backend FRONTEND_URL

1. Go to **Backend Service** in Railway
2. Go to **Variables**
3. Update `FRONTEND_URL` to your frontend URL
4. This redeploys the backend

### 5.2 Update Frontend API URL

1. Go to **Frontend Service** in Railway
2. Go to **Variables**
3. Update `VITE_API_URL` to your backend URL
4. Redeploy frontend

### 5.3 Verify Connection

Open your frontend URL in browser:
- Should show **"🟢 Connected"** status
- Should display 100+ customer messages
- Search, replies, and real-time should work

---

## 📊 Project Structure for Railway

Railway expects this structure:

```
branch-cs-messaging/
├── backend/
│   ├── package.json         ← Railway reads this
│   ├── src/
│   │   ├── server.js        ← Entry point for backend
│   │   ├── db/
│   │   ├── models/
│   │   ├── controllers/
│   │   ├── routes/
│   │   └── scripts/
│   └── data/
│       └── customer_messages.csv
│
├── frontend/
│   ├── package.json         ← Railway reads this
│   ├── src/
│   ├── vite.config.js
│   └── index.html
│
└── data/
    └── customer_messages.csv
```

---

## 🔍 Troubleshooting

### Issue: Backend deployment fails

**Check:**
- ✅ `backend/package.json` exists
- ✅ Root Directory set to `backend`
- ✅ Node version compatible (16+)

**Fix:**
```bash
# Test locally first
cd backend
npm install
npm start
```

### Issue: Frontend can't reach backend

**Check:**
- ✅ `VITE_API_URL` environment variable set correctly
- ✅ Backend URL includes `https://`
- ✅ Backend CORS allows frontend URL

**Fix in frontend:**
Edit `frontend/src/api.js` to add logging:
```javascript
console.log('API_BASE:', API_BASE);
console.log('API_URL:', API_URL);
```

### Issue: "Cannot find module" errors

**Fix:**
```bash
# Ensure all dependencies are in package.json
npm install --save [missing-package]
git add .
git commit -m "Add missing dependency"
git push
```

### Issue: Database not loading CSV data

**Check:**
- ✅ `data/customer_messages.csv` exists in repository
- ✅ Path in `database.js` is correct: `../../../data/customer_messages.csv`
- ✅ CSV file is readable and properly formatted

**Fix:**
Manually add data via API:
```bash
curl -X POST https://your-backend-url/api/messages \
  -H "Content-Type: application/json" \
  -d '{"customer_id":"1","customer_name":"Test","message_text":"Test message","timestamp":"2025-12-18T10:00:00Z"}'
```

---

## 📈 Monitoring on Railway

### View Logs

1. Go to your **Backend Service** in Railway
2. Click **Logs** tab
3. Watch real-time server output

### Monitor Metrics

1. Click **Metrics** tab
2. View:
   - CPU usage
   - Memory usage
   - Response times

### View Deployments

1. Click **Deployments** tab
2. See deployment history
3. Rollback if needed

---

## 🔄 Continuous Deployment

After initial setup, Railway automatically:
- ✅ Watches `main` branch
- ✅ Rebuilds on every push
- ✅ Deploys automatically
- ✅ Keeps production running

**Workflow:**
```bash
# Make changes locally
git add .
git commit -m "Feature: Add something"
git push origin main

# Railway automatically redeploys
```

---

## 🎯 Production Checklist

Before going live:

- [ ] Backend URL copied
- [ ] Frontend URL copied
- [ ] Both URLs exchanged between services
- [ ] Both services redeployed
- [ ] Backend health check works
- [ ] Frontend loads without errors
- [ ] "Connected" indicator shows 🟢
- [ ] Messages load and display
- [ ] Can send replies
- [ ] Real-time updates work
- [ ] Search functionality works
- [ ] Canned responses work

---

## 📝 Environment Variables Summary

### Backend (Railway)
```
NODE_ENV=production
PORT=(Railway auto-assigns)
FRONTEND_URL=https://your-frontend-domain.railway.app
```

### Frontend (Railway)
```
VITE_API_URL=https://your-backend-domain.railway.app
```

---

## 🚀 Quick Redeployment

If you make changes:

**Option 1: Automatic (Recommended)**
```bash
git push origin main
# Railway redeploys automatically
```

**Option 2: Manual Redeploy in Railway**
1. Go to **Deployments** tab
2. Click **Deploy** button
3. Wait for build to complete

---

## 🆘 Support & Resources

- **Railway Docs:** https://docs.railway.app
- **Socket.IO Deployment:** https://socket.io/docs/v4/deployment-guides/
- **Vite Production Build:** https://vitejs.dev/guide/build.html

---

## ✅ Deployment Summary

**After completing this guide:**
- ✅ Backend running on Railway with 100+ customer messages
- ✅ Frontend running on Railway connected to backend
- ✅ Real-time messaging working
- ✅ All features functional in production
- ✅ Automatic deployments on git push
- ✅ Live monitoring and logs available

**Your application is production-ready!** 🎉

---

**Last Updated:** December 18, 2025
**Railway Deployment Guide v1.0**
