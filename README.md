# Branch CS Messaging Web Application

A Customer Support messaging application built for Branch International that enables customer service agents to efficiently manage and respond to customer inquiries with real-time updates and urgency prioritization.

## 🎯 Project Overview

This application provides a modern, intuitive interface for customer support agents to:
- View and manage customer messages sorted by urgency
- Reply to customer inquiries with canned responses
- Search through message history
- Receive real-time updates when new messages arrive
- Track message status (open/replied)

**Data Source:** The application uses **real customer support messages** from Branch International (February 2017), containing authentic loan-related inquiries, payment discussions, and account issues. This demonstrates the urgency detection system with genuine use cases.

## 🛠 Tech Stack

**Frontend:**
- React 18 with Vite
- Socket.IO Client (real-time updates)
- Vanilla CSS (no heavy frameworks)

**Backend:**
- Node.js + Express
- Socket.IO (WebSocket communication)
- sql.js (SQLite compiled to JavaScript - no native compilation required)
- CSV Parser

**Database:**
- SQLite via sql.js (lightweight, file-based, runs in JavaScript)

**Note on Database Choice:**
We use `sql.js` instead of `better-sqlite3` to avoid native compilation requirements. This ensures the application runs on any machine without needing Python, Visual Studio Build Tools, or node-gyp. For production, you would migrate to PostgreSQL or use better-sqlite3 with proper build tools.

## 📋 Features Implemented

✅ **Core Requirements:**
- Multi-agent support (no authentication required)
- Real-time message updates via WebSockets
- CSV data ingestion
- Message urgency scoring (1-5 scale)
- Search functionality
- Canned response templates
- Message threading with reply history
- Clean, intuitive UI

✅ **Urgency Detection:**
- Keyword-based scoring algorithm
- Critical keywords: "urgent", "emergency", "asap", "immediately"
- High priority: "not received", "delay", "disbursement"
- Medium priority: "approval", "loan", "help", "status"

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Step 1: Install Backend Dependencies

```powershell
cd backend
npm install
```

### Step 2: Install Frontend Dependencies

```powershell
cd ../frontend
npm install
```

### Step 3: Start the Backend Server

```powershell
npm run dev
```

The backend will automatically:
- Initialize the SQLite database
- Load **all 101 real customer messages** from `data/customer_messages.csv`
- Calculate urgency scores for each message
- Start the Express server on `http://localhost:3001`
- Ready Socket.IO connections for real-time updates

### Step 4: Start the Frontend Application

Open a new terminal:

```powershell
cd ../frontend
npm run dev
```

The frontend will start on `http://localhost:5173`

### Step 5: Access the Application

Open your browser and navigate to: `http://localhost:5173`

## 🔄 Data Management

The application uses **real Branch customer messages** from `data/customer_messages.csv`. The database automatically loads this data on first startup.

**To reset and reload the data:**
```powershell
Remove-Item backend\data\database.db -Force
npm run dev  # Restart backend to reload from CSV
```

**Data Source:** 101 authenticated customer support messages from Branch International (February 2017) including:
- Loan application inquiries
- Payment and disbursement requests
- Account issues
- Rate appeals
- General support questions

## 📁 Project Structure

```
branch-cs-messaging/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   └── messageController.js    # API request handlers
│   │   ├── db/
│   │   │   └── database.js             # Database initialization
│   │   ├── models/
│   │   │   └── messageModel.js         # Data access layer
│   │   ├── routes/
│   │   │   └── messageRoutes.js        # API routes
│   │   ├── scripts/
│   │   │   └── ingestCSV.js            # CSV ingestion script
│   │   └── server.js                   # Express + Socket.IO setup
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── MessageList.jsx         # Message list sidebar
│   │   │   └── MessageDetail.jsx       # Message detail view
│   │   ├── App.jsx                     # Main application component
│   │   ├── App.css                     # Application styles
│   │   ├── api.js                      # API client & Socket.IO
│   │   ├── utils.js                    # Utility functions
│   │   └── main.jsx                    # React entry point
│   ├── package.json
│   └── vite.config.js
│
├── data/
│   ├── customer_messages.csv           # Sample customer messages
│   └── database.db                     # SQLite database (created on ingest)
│
└── README.md
```

## 🔌 API Endpoints

### Messages

- `GET /api/messages` - Get all messages (with optional filters)
  - Query params: `status`, `search`
  
- `GET /api/messages/:id` - Get single message with reply history

- `POST /api/messages` - Create new customer message
  - Body: `{ customer_id, customer_name, message_text, timestamp }`

- `POST /api/messages/:id/reply` - Reply to a message
  - Body: `{ agent_name, reply_text }`

- `GET /api/messages/search?q=<query>` - Search messages

### Canned Responses

- `GET /api/canned-responses` - Get all canned response templates

## 🎮 Usage Guide

### For Agents:

1. **Enter Your Name:** On first reply, enter your name (stored in browser)
2. **Browse Messages:** Left panel shows all messages sorted by urgency
3. **Select Message:** Click any message to view full details
4. **Quick Responses:** Use the dropdown to insert canned responses
5. **Send Reply:** Type or edit your response and click "Send Reply"
6. **Real-time Updates:** New messages appear automatically

### Message Status Indicators:

- **🔴 Critical (5):** Requires immediate attention
- **🟠 High (4):** High priority
- **🟡 Medium (3):** Standard priority
- **🟢 Low (2):** Can wait
- **⚪ Normal (1):** Default priority

## 🧪 Testing Real-time Features

To test real-time updates, you can simulate new messages:

```powershell
# From the backend directory
curl -X POST http://localhost:3001/api/messages `
  -H "Content-Type: application/json" `
  -d '{\"customer_id\":\"1011\",\"customer_name\":\"Test User\",\"message_text\":\"This is an urgent test message!\",\"timestamp\":\"2025-12-17T10:00:00Z\"}'
```

Or use Postman/Insomnia to send POST requests.

## 🏗 Design Decisions

### Why SQLite?
- Zero configuration
- Embedded database (no separate server needed)
- Perfect for prototypes and small-to-medium workloads
- Easy to deploy and run on any machine

### Why Socket.IO?
- Simple WebSocket abstraction
- Automatic reconnection
- Room-based broadcasting (scalable for multi-agent)
- Fallback support for older browsers

### Why No Authentication?
- Per requirements (assume agents are logged in)
- Reduces complexity for hiring assignment
- Focuses on core messaging functionality

### Urgency Scoring Algorithm:
- Simple, transparent keyword-based system
- Easy to explain and adjust
- No external dependencies or API calls
- Deterministic and testable

## 📊 Database Schema

### Messages Table
```sql
id              INTEGER PRIMARY KEY
customer_id     TEXT
customer_name   TEXT
message_text    TEXT
timestamp       TEXT
urgency_score   INTEGER (1-5)
status          TEXT (open/replied)
created_at      TEXT
```

### Agent Replies Table
```sql
id              INTEGER PRIMARY KEY
message_id      INTEGER (FK)
agent_name      TEXT
reply_text      TEXT
timestamp       TEXT
```

### Canned Messages Table
```sql
id              INTEGER PRIMARY KEY
title           TEXT
content         TEXT
```

## 🚧 Known Limitations

1. **No Authentication:** Agents are not authenticated (per requirements)
2. **Single Database:** Uses single SQLite file (not distributed)
3. **No Pagination:** All messages loaded at once (works for small datasets)
4. **Basic Search:** Simple text search (no fuzzy matching or advanced filters)
5. **No File Attachments:** Text-only messages
6. **Local Storage Only:** Agent names stored in browser localStorage

## 🔮 Future Enhancements (If Time Permits)

- Message pagination for large datasets
- Advanced search filters (date range, urgency, status)
- Agent assignment and workload balancing
- Message templates with variables
- Analytics dashboard
- Email notifications
- Multi-language support
- Customer profile integration
- Sentiment analysis using NLP

## 🎯 Scalability Considerations

### Current Design:
- Single Node.js server
- Single SQLite database
- Suitable for 1-10 agents, < 10K messages

### For Production Scale:

**Database:**
- Migrate to PostgreSQL or MySQL
- Add connection pooling
- Implement database replicas for read scaling

**Backend:**
- Use Redis for Socket.IO adapter (multi-server sync)
- Add message queue (RabbitMQ, Redis) for async processing
- Implement rate limiting and caching
- Horizontal scaling behind load balancer

**Frontend:**
- Add pagination/virtual scrolling
- Implement optimistic UI updates
- Add service worker for offline support
- CDN for static assets

**Infrastructure:**
- Container orchestration (Docker + Kubernetes)
- Monitoring and logging (Prometheus, ELK stack)
- Auto-scaling based on load

## 🐛 Troubleshooting

### Port Already in Use
```powershell
# Kill process on port 3001 (backend)
Get-Process -Id (Get-NetTCPConnection -LocalPort 3001).OwningProcess | Stop-Process

# Kill process on port 5173 (frontend)
Get-Process -Id (Get-NetTCPConnection -LocalPort 5173).OwningProcess | Stop-Process
```

### Database Not Found
```powershell
# Re-run CSV ingestion
cd backend
npm run ingest
```

### Socket Connection Failed
- Ensure backend is running on port 3001
- Check browser console for CORS errors
- Verify `.env` configuration

## 📝 Development Notes

**Time Spent:** ~6-8 hours
- Project setup: 1 hour
- Backend development: 2.5 hours
- Frontend development: 2.5 hours
- Testing & polish: 1 hour
- Documentation: 1 hour

**Code Quality:**
- Clean, readable code with meaningful names
- Separated concerns (MVC-like structure)
- Error handling throughout
- Comments where necessary

## 📄 License

This project is created for Branch International hiring assignment.

## 👤 Author

Created as part of Branch International hiring process - December 2025

---

**Note:** This application is designed to run locally for demonstration purposes. For production deployment, additional security, authentication, and scalability measures would be required.
