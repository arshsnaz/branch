# Branch CS Messaging - Quick Start Guide

## Prerequisites
- Node.js v16+ installed
- Two terminal windows

## Installation

### Terminal 1 - Backend Setup

```powershell
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start the backend server
npm start
```

You should see:
```
📥 Loading customer messages from CSV...
✅ Loaded 101 customer messages from real Branch data (CSV)
✅ Database initialized successfully
🚀 Server running on http://localhost:3001
📡 Socket.IO listening for connections
```

### Terminal 2 - Frontend Setup

```powershell
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the frontend development server
npm run dev
```

You should see:
```
VITE v5.x.x ready in XXX ms
➜  Local:   http://localhost:5173/
```

## Accessing the Application

Open your browser and go to: **http://localhost:5173**

## Adding Sample Data

The database automatically loads **all 101 real customer messages** from the CSV file on first startup. No additional steps are needed!

If you need to reset or reload the data:

```powershell
# Delete the database to force reload from CSV
Remove-Item backend\data\database.db -Force
```

Then restart the backend server with `npm start` and it will automatically reingest the CSV data.

## Troubleshooting

### Port Already in Use
```powershell
# Kill process on port 3001
Get-Process -Id (Get-NetTCPConnection -LocalPort 3001).OwningProcess | Stop-Process -Force

# Kill process on port 5173
Get-Process -Id (Get-NetTCPConnection -LocalPort 5173).OwningProcess | Stop-Process -Force
```

### Database Issues
Simply delete `backend/data/database.db` and restart the backend server. It will recreate the database automatically.

## Features to Test

1. **View Messages** - Messages are sorted by urgency (high to low)
2. **Search** - Type keywords in the search box
3. **Select Message** - Click any message to view details
4. **Canned Responses** - Use the dropdown to insert templates
5. **Reply** - Enter your name and send a reply
6. **Real-time Updates** - Open the app in two browser tabs and see updates in real-time

## API Endpoints

- `GET /api/messages` - Get all messages
- `GET /api/messages/:id` - Get specific message
- `POST /api/messages` - Create new message
- `POST /api/messages/:id/reply` - Reply to message
- `GET /api/canned-responses` - Get canned responses
- `GET /api/messages/search?q=query` - Search messages

## Tech Stack

- **Frontend:** React 18 + Vite
- **Backend:** Node.js + Express
- **Database:** SQLite (sql.js)
- **Real-time:** Socket.IO
