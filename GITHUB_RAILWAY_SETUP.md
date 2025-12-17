# GitHub & Railway Setup Guide

This guide provides step-by-step instructions to push your application to GitHub and deploy it on Railway.

## Part 1: Local Git Setup (One-Time)

### 1.1 Configure Git (if not already done)

```bash
git config --global user.email "your-email@gmail.com"
git config --global user.name "Your Full Name"
```

### 1.2 Navigate to Project Directory

```bash
cd c:\Users\Abubakar\Desktop\Branch
```

### 1.3 Initialize Git Repository

```bash
git init
```

### 1.4 Verify Git is Ready

```bash
git status
```

You should see:
```
On branch master (or main)

No commits yet

nothing to commit
```

---

## Part 2: Add Files to Git

### 2.1 Stage All Files

```bash
git add .
```

### 2.2 Create Initial Commit

```bash
git commit -m "Initial commit: Branch CS Messaging application - ready for Railway deployment"
```

### 2.3 Verify Commit

```bash
git log
```

You should see your commit listed.

---

## Part 3: Create GitHub Repository

### 3.1 Create Repository on GitHub.com

1. Go to https://github.com/new
2. Fill in the form:
   - **Repository name:** `branch-cs-messaging`
   - **Description:** "Branch Customer Support Messaging Application - Real-time agent communication"
   - **Public** (select this option)
   - **Do NOT** initialize with README (we already have one)
3. Click "Create repository"

### 3.2 Note the Repository URL

After creating, GitHub shows you the URL:
```
https://github.com/YOUR_USERNAME/branch-cs-messaging.git
```

Copy this URL - you'll need it next.

---

## Part 4: Connect Local Repository to GitHub

### 4.1 Add Remote Repository

Replace `YOUR_USERNAME` with your actual GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/branch-cs-messaging.git
```

### 4.2 Rename Branch (if needed)

```bash
git branch -M main
```

This renames the default branch to `main` (GitHub's new standard).

### 4.3 Verify Remote is Set

```bash
git remote -v
```

You should see:
```
origin  https://github.com/YOUR_USERNAME/branch-cs-messaging.git (fetch)
origin  https://github.com/YOUR_USERNAME/branch-cs-messaging.git (push)
```

---

## Part 5: Push Code to GitHub

### 5.1 Push to GitHub

```bash
git push -u origin main
```

**Note:** This might ask for authentication:
- Use **GitHub Personal Access Token** or **GitHub CLI** authentication
- Modern GitHub doesn't accept passwords - you need a Personal Access Token

### 5.2 Generate Personal Access Token (if needed)

If you get authentication errors:

1. Go to https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Give it a name: `branch-messaging-deploy`
4. Select scopes: `repo` (all checked)
5. Click "Generate token"
6. Copy the token - you'll use it as password in the next step

### 5.3 Push with Token

When prompted for password during push:
- **Username:** Your GitHub username
- **Password:** Paste your Personal Access Token

---

## Part 6: Verify Code is on GitHub

### 6.1 Check GitHub Repository

1. Go to https://github.com/YOUR_USERNAME/branch-cs-messaging
2. You should see all your files:
   - `backend/` folder
   - `frontend/` folder
   - `data/` folder
   - All markdown files (README.md, RAILWAY_QUICK_START.md, etc.)

### 6.2 Verify Important Files

Check that these critical files are present:
- ✅ `backend/src/server.js`
- ✅ `backend/package.json`
- ✅ `frontend/src/App.jsx`
- ✅ `frontend/package.json`
- ✅ `frontend/vite.config.js`
- ✅ `data/customer_messages.csv`
- ✅ `.gitignore`

---

## Part 7: Railway Account Setup

### 7.1 Create Railway Account

1. Go to https://railway.app
2. Click "Dashboard"
3. Sign up with GitHub (recommended - makes it easier)
4. Authorize Railway to access your GitHub account

### 7.2 Verify You Can Access Railway

1. Go to https://railway.app/dashboard
2. You should see "Start a New Project" button

---

## Part 8: Deploy to Railway

### 8.1 Create New Railway Project

1. Go to https://railway.app/dashboard
2. Click "Create a new project"
3. Click "Deploy from GitHub"

### 8.2 Connect GitHub Repository

1. Click "Configure GitHub App"
2. Select your GitHub account
3. Select the `branch-cs-messaging` repository
4. Click "Authorize"

### 8.3 Let Railway Auto-Detect Services

Railway will scan your repository and:
1. Detect both `backend/` and `frontend/` directories
2. Create two services automatically
3. Start building both services

---

## Part 9: Configure Services on Railway

### 9.1 Configure Backend Service

In Railway Dashboard:

1. Click on the Backend service
2. Go to **Settings** tab:
   - Root Directory: `backend`
   - Framework: Node.js (auto-detected)

3. Go to **Variables** tab - Add these environment variables:
   ```
   NODE_ENV=production
   PORT=3001
   FRONTEND_URL=https://your-frontend-domain.railway.app
   ```
   (Leave FRONTEND_URL blank for now - you'll update it later)

4. Go to **Deploy** tab:
   - Wait for build to complete
   - Copy the Backend Domain (looks like: `https://branch-cs-backend-production.railway.app`)

### 9.2 Configure Frontend Service

In Railway Dashboard:

1. Click on the Frontend service
2. Go to **Settings** tab:
   - Root Directory: `frontend`
   - Framework: Node.js
   - Install Command: `npm install`
   - Build Command: `npm run build`
   - Start Command: `npm run preview`

3. Go to **Variables** tab - Add:
   ```
   VITE_API_URL=https://your-backend-domain.railway.app
   ```
   (Replace with actual backend domain from step 9.1)

4. Go to **Deploy** tab:
   - Wait for build to complete
   - Copy the Frontend Domain (looks like: `https://branch-cs-frontend-production.railway.app`)

---

## Part 10: Complete Service Configuration

### 10.1 Update Backend with Frontend URL

Now that you have the Frontend domain:

1. Go to Backend service on Railway
2. Click **Variables**
3. Update `FRONTEND_URL` to your Frontend domain
4. Click **Deploy** to restart backend with updated settings

### 10.2 Verify Both Services

1. Backend shows: **Deployed** ✅
2. Frontend shows: **Deployed** ✅
3. Both have assigned domains

---

## Part 11: Test the Deployment

### 11.1 Test Backend Health

```bash
curl https://your-backend-domain.railway.app/health
```

Expected response:
```json
{"status":"ok","timestamp":"2024-01-15T10:30:00.000Z"}
```

### 11.2 Test Frontend

1. Open your browser
2. Go to: `https://your-frontend-domain.railway.app`
3. You should see the Branch CS Messaging interface
4. Messages should load (showing 100+ real customer messages)

### 11.3 Test Real-Time Features

1. Open the app in two browser tabs
2. In Tab 1, type a test reply
3. In Tab 2, you should see the reply appear in real-time
4. Check that Socket.IO connection shows as connected

### 11.4 Verify CSV Data Loaded

1. Open the app
2. Look for messages with text like "not received", "delay", "disbursement"
3. These are from the real CSV file (100+ Branch customer messages from Feb 2017)

---

## Part 12: Continuous Deployment (Auto-Deploy)

### 12.1 How It Works

- Railway watches your GitHub repository
- When you push code to `main` branch
- Railway automatically rebuilds and redeploys both services
- No manual intervention needed

### 12.2 Make a Change & Push

1. Edit a file locally (e.g., update README.md)
2. Commit and push:
   ```bash
   git add .
   git commit -m "Update documentation"
   git push origin main
   ```
3. Go to Railway Dashboard
4. Watch both services rebuild automatically
5. When complete, refresh your app in browser

---

## Part 13: Accessing Logs

### 13.1 Backend Logs

1. Railway Dashboard → Backend service
2. Click **Deploy** tab
3. Click **View Logs**
4. You should see:
   ```
   ✅ Database initialized successfully
   📥 Loading customer messages from CSV...
   ✅ Loaded 100 customer messages from real Branch data (CSV)
   🚀 Server running on...
   ```

### 13.2 Frontend Logs

1. Railway Dashboard → Frontend service
2. Click **Deploy** tab
3. Click **View Logs**
4. You should see:
   ```
   Building frontend...
   npm run build
   > vite build
   ✅ built in Xs
   ```

---

## Part 14: Monitoring

### 14.1 Daily Checks

- [ ] Backend shows "Deployed" status
- [ ] Frontend shows "Deployed" status
- [ ] Health check endpoint returns status: ok
- [ ] App loads without errors
- [ ] Messages display correctly

### 14.2 Update Procedure

After making code changes:

```bash
# 1. Make changes locally
# 2. Test locally
# 3. Commit changes
git add .
git commit -m "Describe your changes"

# 4. Push to GitHub
git push origin main

# 5. Watch Railway dashboard for automatic redeploy
```

---

## Part 15: Troubleshooting

### Problem: "Permission denied" when pushing

**Solution:**
- Use Personal Access Token instead of password
- Or use `git remote set-url` to update to correct URL

### Problem: "Repository not found"

**Solution:**
- Verify the URL in git remote: `git remote -v`
- Make sure GitHub username is correct
- Check that repository exists on GitHub

### Problem: Services show "Build Error"

**Solution:**
1. Click on the service → Deploy tab
2. Click "View Logs" to see the error
3. Common issues:
   - Missing `package.json` in root directory
   - Syntax errors in code
   - Missing dependencies
4. Fix locally, commit, and push to retry

### Problem: Backend won't start

**Solution:**
1. Check logs for error messages
2. Verify environment variables are set
3. Check that CSV file exists in repository
4. Restart the service

### Problem: Frontend shows blank page

**Solution:**
1. Check browser console for errors
2. Verify VITE_API_URL is set correctly
3. Check Network tab - is API call going to correct URL?
4. Redeploy frontend

---

## Part 16: Final Checklist

Before considering deployment complete:

- [ ] GitHub repository created with all code
- [ ] Railway project created with GitHub integration
- [ ] Backend service configured and showing "Deployed"
- [ ] Frontend service configured and showing "Deployed"
- [ ] Backend health endpoint responds with 200 status
- [ ] Frontend loads without errors
- [ ] Messages display (100+ customer messages visible)
- [ ] Real-time features work (replies sync in real-time)
- [ ] CSV data loaded (check backend logs)
- [ ] Environment variables set correctly
- [ ] Auto-deploy working (git push triggers rebuild)

---

## Summary

You now have:
1. ✅ Code on GitHub with Git history
2. ✅ Automatic deployment pipeline via Railway
3. ✅ Backend service running with CSV data
4. ✅ Frontend service connected to backend
5. ✅ Real-time messaging between agents
6. ✅ All 9 features working in production

**Your application is live!** 🚀

Access it at: `https://your-frontend-domain.railway.app`

---

## Next Steps

1. **Share the URL** with your team to test
2. **Monitor the logs** for any issues
3. **Make updates** by pushing to GitHub
4. **Scale** if needed by upgrading Railway plan

For detailed Railway docs: https://docs.railway.app
