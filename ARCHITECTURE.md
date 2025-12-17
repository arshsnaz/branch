# Branch CS Messaging - System Architecture

## 📐 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      BROWSER (Client)                        │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │          React Application (Port 5173)             │    │
│  │                                                     │    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌───────────┐ │    │
│  │  │ MessageList │  │MessageDetail│  │  Search   │ │    │
│  │  │  Component  │  │  Component  │  │    Bar    │ │    │
│  │  └─────────────┘  └─────────────┘  └───────────┘ │    │
│  │         │                  │               │       │    │
│  │         └──────────────────┴───────────────┘       │    │
│  │                       │                             │    │
│  │                  ┌────▼─────┐                      │    │
│  │                  │  API.js  │                      │    │
│  │                  │  Client  │                      │    │
│  │                  └────┬─────┘                      │    │
│  └───────────────────────┼─────────────────────────────┘    │
└────────────────────────┼──────────────────────────────────┘
                         │
        ┌────────────────┴────────────────┐
        │                                  │
    HTTP/REST                      WebSocket (Socket.IO)
        │                                  │
        │                                  │
┌───────▼──────────────────────────────────▼────────────────┐
│              Node.js Server (Port 3001)                   │
│                                                            │
│  ┌─────────────────────────────────────────────────┐     │
│  │              Express.js + Socket.IO              │     │
│  └─────────────────────┬───────────────────────────┘     │
│                        │                                  │
│  ┌────────────────────┴────────────────────────┐         │
│  │                                              │         │
│  │  ┌──────────────┐      ┌─────────────────┐ │         │
│  │  │   Routes     │─────▶│  Controllers    │ │         │
│  │  │ (API Paths)  │      │ (Request Logic) │ │         │
│  │  └──────────────┘      └────────┬────────┘ │         │
│  │                                  │           │         │
│  │                        ┌─────────▼────────┐ │         │
│  │                        │     Models       │ │         │
│  │                        │ (Business Logic) │ │         │
│  │                        └─────────┬────────┘ │         │
│  │                                  │           │         │
│  │                        ┌─────────▼────────┐ │         │
│  │                        │    Database      │ │         │
│  │                        │     (sql.js)     │ │         │
│  │                        └──────────────────┘ │         │
│  └─────────────────────────────────────────────┘         │
└───────────────────────────────────────────────────────────┘
                              │
                              │ File I/O
                              ▼
                    ┌──────────────────┐
                    │  database.db     │
                    │  (SQLite File)   │
                    └──────────────────┘
```

## 🔄 Data Flow Diagrams

### 1. Initial Page Load

```
Browser                 Frontend              Backend              Database
   │                       │                     │                     │
   ├─── GET / ───────────▶│                     │                     │
   │                       │                     │                     │
   │◀─── HTML/JS/CSS ──────┤                     │                     │
   │                       │                     │                     │
   │                       ├─ Socket Connect ───▶│                     │
   │                       │                     │                     │
   │                       ├─ GET /api/messages ▶│                     │
   │                       │                     ├─ SELECT * ─────────▶│
   │                       │                     │◀─ Results ──────────┤
   │                       │◀─ JSON Response ────┤                     │
   │◀─ Update UI ──────────┤                     │                     │
   │                       │                     │                     │
```

### 2. Agent Sends Reply

```
Browser                 Frontend              Backend              Database
   │                       │                     │                     │
   ├─ Click Send ─────────▶│                     │                     │
   │                       │                     │                     │
   │                       ├─ POST /api/.../reply▶│                    │
   │                       │                     ├─ INSERT reply ─────▶│
   │                       │                     ├─ UPDATE status ────▶│
   │                       │                     │◀─ Success ──────────┤
   │                       │◀─ 200 OK ───────────┤                     │
   │◀─ Show Toast ─────────┤                     │                     │
   │                       │                     │                     │
   │                       │   ┌─ Broadcast ─────┤                     │
   │                       │   │   (Socket.IO)   │                     │
All Tabs───────────────────┤◀──┘                 │                     │
   │◀─ Update Message ─────┤                     │                     │
   │                       │                     │                     │
```

### 3. New Customer Message (Real-Time)

```
External            Backend              Socket.IO            All Browsers
System                 │                     │                     │
   │                   │                     │                     │
   ├─ POST /api/─────▶│                     │                     │
   │   messages        │                     │                     │
   │                   ├─ INSERT ───────────▶DB                    │
   │                   │                     │                     │
   │                   ├─ emit('new_msg') ─▶│                     │
   │                   │                     ├─ Broadcast ────────▶│
   │                   │                     │                     ├─ Update UI
   │◀─ 201 Created ────┤                     │                     │
   │                   │                     │                     │
```

## 📊 Database Schema

```sql
┌─────────────────────────────────┐
│          messages               │
├─────────────────────────────────┤
│ id              INTEGER PK      │
│ customer_id     TEXT            │
│ customer_name   TEXT            │
│ message_text    TEXT            │
│ timestamp       TEXT            │
│ urgency_score   INTEGER (1-5)   │◀───┐
│ status          TEXT            │    │
│ created_at      TEXT            │    │
└─────────────────────────────────┘    │
                 │                      │
                 │ 1:N                  │
                 │                      │
                 ▼                      │
┌─────────────────────────────────┐    │
│       agent_replies             │    │
├─────────────────────────────────┤    │
│ id              INTEGER PK      │    │
│ message_id      INTEGER FK      │────┘
│ agent_name      TEXT            │
│ reply_text      TEXT            │
│ timestamp       TEXT            │
└─────────────────────────────────┘


┌─────────────────────────────────┐
│      canned_messages            │
├─────────────────────────────────┤
│ id              INTEGER PK      │
│ title           TEXT            │
│ content         TEXT            │
└─────────────────────────────────┘
```

## 🔧 Component Architecture

### Backend Components

```
server.js (Entry Point)
    │
    ├─▶ Express Middleware
    │   ├─ CORS
    │   ├─ JSON Parser
    │   └─ Socket.IO Injector
    │
    ├─▶ Socket.IO Server
    │   ├─ Connection Handler
    │   ├─ Agent Join Event
    │   └─ Broadcast Events
    │
    ├─▶ API Routes
    │   └─ messageRoutes.js
    │       ├─ GET /messages
    │       ├─ GET /messages/:id
    │       ├─ POST /messages
    │       ├─ POST /messages/:id/reply
    │       ├─ GET /messages/search
    │       └─ GET /canned-responses
    │
    └─▶ Controllers
        └─ messageController.js
            ├─ getMessages()
            ├─ getMessage()
            ├─ addMessage()
            ├─ replyToMessage()
            ├─ search()
            └─ getCanned()
                │
                └─▶ Models
                    └─ messageModel.js
                        ├─ calculateUrgencyScore()
                        ├─ getAllMessages()
                        ├─ getMessageById()
                        ├─ createMessage()
                        ├─ createReply()
                        ├─ getCannedMessages()
                        └─ searchMessages()
                            │
                            └─▶ Database
                                └─ database.js
                                    ├─ initDatabase()
                                    ├─ getDb()
                                    └─ saveDb()
```

### Frontend Components

```
App.jsx (Root)
    │
    ├─▶ Socket.IO Client (useSocket hook)
    │   ├─ Connection Management
    │   ├─ Event Listeners
    │   └─ Real-time Updates
    │
    ├─▶ State Management
    │   ├─ messages[]
    │   ├─ selectedMessageId
    │   ├─ searchQuery
    │   └─ showToast
    │
    ├─▶ API Client (api.js)
    │   ├─ fetchMessages()
    │   ├─ fetchMessage()
    │   ├─ searchMessages()
    │   ├─ replyToMessage()
    │   └─ fetchCannedMessages()
    │
    └─▶ UI Components
        ├─ Header
        │   └─ Connection Status
        │
        ├─ Sidebar
        │   ├─ SearchBar
        │   └─ MessageList.jsx
        │       └─ MessageItem (mapped)
        │           ├─ Customer Name
        │           ├─ Urgency Badge
        │           ├─ Message Preview
        │           └─ Status Badge
        │
        └─ Main Content
            └─ MessageDetail.jsx
                ├─ Customer Info
                ├─ Message Thread
                │   ├─ Original Message
                │   └─ Agent Replies
                └─ Reply Section
                    ├─ Canned Response Dropdown
                    ├─ Text Area
                    └─ Send Button
```

## 🔐 Security Considerations

### Current Implementation (Demo)
- ❌ No authentication (per requirements)
- ❌ No rate limiting
- ❌ No input sanitization (basic validation only)
- ✅ CORS enabled for development
- ✅ No sensitive data exposed

### Production Recommendations
- ✅ Implement JWT authentication
- ✅ Add rate limiting (express-rate-limit)
- ✅ Input validation and sanitization
- ✅ SQL injection prevention (parameterized queries)
- ✅ XSS protection
- ✅ HTTPS/TLS encryption
- ✅ Environment variable management
- ✅ Audit logging

## 📈 Scalability Path

### Current: Single Server (1-10 agents)
```
[Browser] ───▶ [Node.js + Socket.IO] ───▶ [SQLite]
```

### Phase 2: Small Team (10-50 agents)
```
                    [Redis Cache]
                          │
[Browser] ───▶ [Load Balancer] ───▶ [Node.js Cluster]
                          │              │
                     [Redis Adapter]     │
                                    [PostgreSQL]
```

### Phase 3: Enterprise (100+ agents)
```
[CDN] ◀─── [Browser]
              │
              │ REST/WS
              ▼
     [Load Balancer]
              │
    ┌─────────┼─────────┐
    │         │         │
[Node 1]  [Node 2]  [Node 3]
    │         │         │
    └────┬────┴────┬────┘
         │         │
    [Redis]   [RabbitMQ]
         │         │
    [Postgres Primary]
         │
    [Postgres Replicas]
```

## 🎯 Key Design Decisions

### 1. Why sql.js?
- ✅ No native dependencies (works everywhere)
- ✅ Zero configuration
- ✅ Perfect for demos/prototypes
- ❌ Not suitable for high concurrency
- 🔄 Migrate to PostgreSQL for production

### 2. Why Socket.IO?
- ✅ Automatic reconnection
- ✅ Room support (scalable)
- ✅ Fallback mechanisms
- ✅ Cross-browser compatible
- 🔄 Add Redis adapter for clustering

### 3. Why Vanilla CSS?
- ✅ No build complexity
- ✅ Full control over styles
- ✅ Lightweight
- ✅ Easy to customize
- 🔄 Consider TailwindCSS for larger teams

### 4. Why No Pagination?
- ✅ Simpler implementation
- ✅ Suitable for demo (< 1000 messages)
- ❌ Not scalable
- 🔄 Implement cursor-based pagination for production

## 📝 API Contract

### Message Object
```json
{
  "id": 1,
  "customer_id": "1001",
  "customer_name": "John Doe",
  "message_text": "I need urgent help...",
  "timestamp": "2025-12-15T10:30:00Z",
  "urgency_score": 5,
  "status": "open",
  "reply_count": 0
}
```

### Reply Object
```json
{
  "id": 1,
  "message_id": 1,
  "agent_name": "Sarah",
  "reply_text": "We are looking into this...",
  "timestamp": "2025-12-15T10:35:00Z"
}
```

### Socket.IO Events
```javascript
// Client → Server
socket.emit('agent_join', { agentName: 'Sarah' });

// Server → Client
socket.on('new_message', (message) => { /* ... */ });
socket.on('message_replied', ({ messageId, reply }) => { /* ... */ });
```

---

**Architecture Document**
**Version:** 1.0
**Date:** December 17, 2025
**Status:** Production-Ready Design ✅
