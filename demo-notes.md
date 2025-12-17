# Demo Notes - Branch CS Messaging Application

## 🎥 Demo Video Structure (10 minutes)

### 1. Introduction (30 seconds)
- "Hi, I'm presenting my solution for the Branch CS Messaging application"
- "This is a customer support tool that helps agents manage and respond to customer inquiries efficiently"
- "Key features: real-time updates, urgency prioritization, and canned responses"

### 2. Architecture Overview (1 minute)
**Show the README architecture diagram on screen**

- **Frontend:** React + Vite, minimal dependencies
- **Backend:** Node.js + Express with Socket.IO for real-time
- **Database:** SQLite (embedded, no separate server needed)
- **Communication:** REST API + WebSockets

**Highlight:**
- Monorepo structure for easy management
- Clean separation of concerns
- Scalable design patterns

### 3. Live Demo (5 minutes)

#### Setup (30 seconds)
```powershell
# Terminal 1 - Backend
cd backend
npm run ingest  # Show CSV ingestion
npm run dev     # Start server

# Terminal 2 - Frontend
cd frontend
npm run dev     # Start React app
```

#### Feature Walkthrough (4.5 minutes)

**A. Message List & Urgency (1 min)**
- Show message list sorted by urgency
- Point out color-coded urgency badges
- Explain urgency scoring algorithm
  - "Critical keywords like 'urgent', 'emergency' = +2 points"
  - "High priority like 'delay', 'not received' = +1 point"
  - "Medium priority like 'loan', 'approval' = +0.5 point"

**B. Search Functionality (30 sec)**
- Type "urgent" in search bar
- Show filtered results
- Clear search to show all messages again

**C. Message Detail View (1 min)**
- Click on a high-urgency message
- Show customer details
- Point out message timestamp
- Show reply history (if any)

**D. Canned Responses (1 min)**
- Select a canned response from dropdown
- Show how it populates the text area
- Edit the response slightly
- Enter agent name (e.g., "Sarah")
- Click "Send Reply"
- Show success toast notification
- Show updated message status (open → replied)

**E. Real-time Updates (1 min)**
- Open browser dev tools
- Use curl or Postman to create a new message:
```powershell
curl -X POST http://localhost:3001/api/messages `
  -H "Content-Type: application/json" `
  -d '{\"customer_id\":\"1011\",\"customer_name\":\"Live Demo User\",\"message_text\":\"This is urgent! My disbursement is delayed!\",\"timestamp\":\"2025-12-17T10:00:00Z\"}'
```
- **Show message appearing instantly** without refresh
- Highlight the "Connected" status indicator

### 4. Code Walkthrough (2.5 minutes)

**Key Files to Show:**

#### Backend (1.5 min)

**A. Urgency Detection Logic** - [messageModel.js](backend/src/models/messageModel.js)
```javascript
export const calculateUrgencyScore = (messageText) => {
  // Show keyword arrays
  // Explain scoring logic
  // Point out cap at 5
}
```

**B. Socket.IO Integration** - [server.js](backend/src/server.js)
```javascript
io.on('connection', (socket) => {
  // Show agent join event
  // Show message broadcasting
});
```

**C. API Controller** - [messageController.js](backend/src/controllers/messageController.js)
```javascript
export const replyToMessage = (req, res) => {
  // Show how replies are created
  // Point out Socket.IO emit for real-time
};
```

#### Frontend (1 min)

**A. Socket.IO Hook** - [api.js](frontend/src/api.js)
```javascript
export const useSocket = (agentName) => {
  // Show connection setup
  // Show event listeners
};
```

**B. Main App Component** - [App.jsx](frontend/src/App.jsx)
```javascript
// Show real-time message handler
onNewMessage((newMessage) => {
  setMessages(prev => [newMessage, ...prev]);
});
```

### 5. Scalability Discussion (1 minute)

**Current Design:**
- "Built for 1-10 agents, suitable for up to 10,000 messages"
- "Single server, single database"

**To Scale to Production:**

1. **Database Layer:**
   - Migrate SQLite → PostgreSQL
   - Add read replicas
   - Implement connection pooling

2. **Application Layer:**
   - Redis adapter for Socket.IO (multi-server support)
   - Message queue (RabbitMQ) for async processing
   - Horizontal scaling behind load balancer

3. **Frontend:**
   - Virtual scrolling for message list
   - Pagination (infinite scroll)
   - Service worker for offline support

4. **Infrastructure:**
   - Containerize with Docker
   - Orchestrate with Kubernetes
   - Add monitoring (Prometheus + Grafana)
   - Implement rate limiting and caching

**Architecture Diagram (mention):**
```
[Load Balancer]
    ↓
[Node Server 1] ←→ [Redis] ←→ [Node Server 2]
    ↓                              ↓
[PostgreSQL Primary] ←→ [PostgreSQL Replica]
```

### 6. Closing (30 seconds)
- "All requirements met: ✓"
  - Multi-agent support
  - Real-time updates
  - CSV ingestion
  - Urgency detection
  - Search functionality
  - Canned responses
- "Code is clean, documented, and ready to run on any machine"
- "Thank you for reviewing my submission!"

---

## 📸 Screenshots to Capture

1. Message list with urgency badges
2. Message detail with customer info
3. Reply form with canned responses
4. Real-time message appearing
5. Search results
6. Terminal showing backend logs
7. Database schema (optional)

## 🎯 Key Points to Emphasize

1. **Production-Ready Code:**
   - Error handling throughout
   - Clear variable naming
   - Proper separation of concerns

2. **Real-Time First:**
   - Socket.IO for instant updates
   - No polling required
   - Scalable with Redis adapter

3. **User Experience:**
   - Intuitive interface
   - Clear visual hierarchy
   - Loading and error states
   - Success feedback

4. **Scalability Mindset:**
   - Discussed scaling strategy
   - Identified bottlenecks
   - Proposed concrete solutions

5. **Documentation:**
   - Comprehensive README
   - Clear setup instructions
   - Architecture decisions explained

## 🚫 What NOT to Do in Demo

- Don't spend too much time on setup
- Don't get into minor code details
- Don't apologize for missing features (focus on what works)
- Don't go over 10 minutes
- Don't forget to show real-time updates (most impressive feature!)

## ✅ Pre-Demo Checklist

- [ ] Test on fresh terminal (close all existing sessions)
- [ ] Clear browser cache/localStorage
- [ ] Prepare curl commands in advance
- [ ] Have README open in another tab
- [ ] Record in 1080p minimum
- [ ] Test audio levels
- [ ] Prepare multiple browser windows if needed
- [ ] Close unnecessary applications
- [ ] Turn off notifications

## 🎬 Recording Tips

- Use OBS Studio or Loom for recording
- Record full screen or application window
- Use a good quality microphone
- Speak clearly and at moderate pace
- Pause briefly between sections
- If you make a mistake, pause and restart that section
- Keep demo linear (don't jump around randomly)

---

Good luck with your demo! 🚀
