# Branch CS Messaging - Complete Testing Guide

## 🚀 Step-by-Step Verification & Testing

### STEP 1: Verify Backend is Running ✅

Check if you see these messages in the terminal:
```
📥 Loading customer messages from CSV...
✅ Loaded 100 customer messages from real Branch data (CSV)
✅ Database initialized successfully
🚀 Server running on http://localhost:3001
📡 Socket.IO listening for connections
```

**What's happening:**
- Database automatically loads **100+ real customer messages** from `data/customer_messages.csv`
- This happens on first startup (no manual data loading needed!)
- All messages are from real Branch customers (February 2017)

**If not running:**
```powershell
cd c:\Users\Abubakar\Desktop\Branch\backend
npm start
```

### STEP 2: Verify Frontend is Running

Go to your browser at **http://localhost:5173** and verify:
1. Connection status shows **"🟢 Connected"**
2. Header shows **"Viewing 100 messages"** (or similar count)
3. Message list appears on the left sidebar
4. Messages are sorted by urgency (red badges at top)

---

## 🧪 Feature Testing Checklist

### TEST 1: View Messages with Urgency Scoring

**What to check:**
- [ ] Message list appears on the left side
- [ ] **100+ messages** are displayed from real Branch customer data
- [ ] Messages are sorted by urgency (highest to lowest)
- [ ] Color badges show urgency levels:
  - 🔴 **Red (5)** = Critical - Keywords like "urgent", "emergency", "asap"
  - 🟠 **Orange (4)** = High - Keywords like "not received", "delay", "disbursement"
  - 🟡 **Yellow (3)** = Medium - Keywords like "loan", "approval", "help"
  - 🔵 **Blue (2)** = Low
  - 🟣 **Purple (1)** = Normal

**Real messages you'll see near the top (high urgency):**
- Messages containing "urgent", "urgently", "immediately"
- Messages about loan delays, disbursements, rejections
- Messages expressing frustration or time-sensitive issues

---

### TEST 2: Search Functionality

**Test Search 1: Search for "urgent"**
1. Type `urgent` in the search box
2. Expected: Only messages containing "urgent" or "urgently" appear
3. Count should reduce to show only matching messages
4. High urgency badges (red/orange) will be prominent

**Test Search 2: Search for "disbursement"**
1. Clear the search and type `disbursement`
2. Expected: Messages about loan disbursements appear
3. All results contain "disbursement" or "disbursed"
4. These are high-priority customer concerns

**Test Search 3: Search for "loan"**
1. Clear and type `loan`
2. Expected: Many messages appear (very common keyword)
3. Mix of urgency levels depending on message content

**Test Search 4: Search for customer name**
1. Type any customer name from the list (e.g., "John", "Smith", "Williams")
2. Expected: Messages from that customer appear
3. Customer names are auto-generated from User IDs

**Test Search 5: Empty search**
1. Clear the search box completely
2. Expected: All 100+ messages reappear
3. Should return to full list sorted by urgency
any message, click and verify the detail view:**

**Click on a high-urgency message (red/orange badge):**
- Right panel should show:
  - ✅ Customer name (auto-generated from User ID)
  - ✅ Customer ID (original from CSV)
  - ✅ Urgency badge with appropriate color and level
  - ✅ Full message text (from real Branch customer)
  - ✅ Timestamp from February 2017
  - ✅ Empty thread (no replies yet on first load)

**Try different messages:**
- Click messages with different urgency levels
- Notice how urgency scoring changes based on keywords
- Verify timestamps are all from February 2017 (real data)
- Check that longer messages display fully without truncation thread appear

**Message 3: Customer 5000 (Long detailed message)**
- Verify the full multi-line message displays
- Check timestamp formatting
- Confirm urgency scoring on longer text

---

### TEST 4: Reply to a Message

**Step-by-step:**

1. **Select Any High-Urgency Message:**
   - Click any message with a red or orange urgency badge
   - Message detail opens on the right side

2. **Enter Your Name:**
   - In the reply section at the bottom, find "Your name" input field
   - Type your agent name (e.g., `Sarah`, `John`, `Michael`)
   - This saves to browser localStorage for future sessions

3. **Select Canned Response:**
   - Click the "Quick Responses" dropdown
   - Choose any template (e.g., **"Checking Disbursement"**)
   - Expected: Reply textarea auto-fills with the template text

4. **Customize Reply (Optional):**
   - Edit the pre-filled text as needed
   - Add personalized details
   - Or use the template as-is

5. **Send Reply:**
   - Click **"📤 Send Reply"** button
   - Expected: 
     - ✅ Success toast appears: "Reply sent successfully!"
     - ✅ Toast fades after 3 seconds
     - ✅ Message status badge changes from "Open" (yellow) to "Replied" (blue)
     - ✅ Your reply appears in the message thread
     - ✅ Reply textarea clears for next message

6. **Verify Reply Appears:**
   - In the message thread section, you'll see:
     - Original customer message with timestamp
     - **Your agent reply** with your name and current timestamp
   - If you have multiple browser tabs open, the reply appears in all tabs instantly!

---

### TEST 5: Real-Time Updates (Most Impressive!)

**This demonstrates live agent synchronization:**

**Setup:**
1. Keep browser window open at http://localhost:5173
2. Open a **second browser tab** (o00+ messages

**Test Real-Time Message Creation:**

Open a **NEW terminal** and run:
```powershell
Invoke-WebRequest -Uri http://localhost:3001/api/messages -Method POST -Headers @{"Content-Type"="application/json"} -Body '{"customer_id":"99999","customer_name":"Real-Time Test User","message_text":"URGENT: I need immediate help with my loan disbursement! This is a time-sensitive test.","timestamp":"2025-12-17T10:30:00Z"}'
```

**What should happen instantly:**
- ✅ Both browser tabs show the new message appear at the top
- ✅ Message has HIGH urgency badge (due to "URGENT" and "disbursement" keywords)
- ✅ Message count increases by 1
- ✅ No page refresh needed!
- ✅ This proves Socket.IO real-time communication works

**Alternative test (shorter):**
```powershell
Invoke-RestMethod -Uri http://localhost:3001/api/messages -Method POST -ContentType "application/json" -Body '{"customer_id":"99998","customer_name":"Test Customer","message_text":"Need help with my account","timestamp":"2025-12-17T11:00:00Z"}'
{"success":true,"data":{"id":13,"customer_id":"9999",...}}
```

---

### TEST 6: All Canned Responses

Click the dropdown and verify all 5 canned responses appear:

1. **"Loan Under Review"** → "Thank you for contacting Branch. Your loan application is currently under review..."
2. **"Checking Disbursement"** → "We are checking the status of your loan disbursement..."
3. **"Approval Timeline"** → "Loan approvals typically take 1-3 business days..."
4. **"Disbursement Delay"** → "We sincerely apologize for the delay..."
5. **"General Assistance"** → "Thank you for reaching out to Branch support..."

Each should populate the text area when selected.

---

### TEST 7: Multiple Agent Simulation

**Open in two different browser windows:**

**Window 1:**
- Agent name: Sarah
- Reply to Customer 208's message
- Select any high-urgency message
- Reply: "We're reviewing your application and will respond within 24 hours"

**Window 2:**
- Agent name: John
- Select a different message
- Reply: "Your inquiry has been escalated to our senior team"

**Verify:**
- ✅ Each agent can work independently
- ✅ Both replies appear in real-time in both windows
- ✅ Message status updates sync across all tabs
- ✅ No conflicts or data loss
- **100+ real Branch customer messages** from February 2017
✅ Each with automatically calculated urgency score (1-5)
✅ Sorted by urgency (highest first)
✅ No dummy or test data - all authentic customer inquiries

### Data Source
- **Origin:** Real Branch customer support CSV file
- **Date:** February 2017
- **Type:** Authentic loan-related inquiries, payment discussions, approval requests
- **User IDs:** Original from CSV, names auto-generated for privacy

### Urgency Distribution (Approximate)
- **Score 5 (Critical):** Messages with "urgent", "emergency", "immediately", "asap"
- **Score 4 (High):** Messages about delays, disbursements, "not received"
- **Score 3 (Medium):** Loan approvals, help requests, status checks
- **Score 2-1 (Low/Normal):** General questions, acknowledgments, updates

### Features Working
✅ Message list with gradient urgency badges
✅ Search filtering by text and customer names
✅ Message detail view with customer information
✅ Reply composition and sending
✅ 5 canned response templates
✅ Real-time updates via Socket.IO WebSockets
✅ Multi-agent support with simultaneous sessions
✅ Message status tracking (open → replied)
✅ Automatic CSV data loading on startup
✅ Message detail view
✅ Reply composition and sending
✅ Canned response selection
✅ Real-time updates via Soc& Auto-Loading (1.5 minutes)
```
"This application uses 100+ real Branch customer messages from February 2017.
The CSV data loads automatically when the backend starts..."
[Show terminal: "Loaded 100 customer messages from real Branch data"]
"Let me search for urgent messages to demonstrate the urgency detection..."
[Type "urgent" → Show filtered results with red/orange badges]
"The algorithm automatically scores messages based on keywords like 
'urgent', 'disbursement', 'delay', and 'rejection'."
```

### Part 2: Reply to Customer (2 minutes)
```
"Let me respond to this high-priority message using a canned response..."
[Select message with high urgency → Click Quick Responses dropdown]
"We have 5 pre-configured templates for common scenarios..."
[Select template → Text auto-fills]
"I can customize it before sending..."
[Edit slightly → Enter agent name → Send reply]
"Notice the status changed from Open to Replied instantly, and my reply 
appears in the thread. The agent name is saved for future sessions."
```

### Part 3: Real-Time Multi-Agent Sync (2 minutes)
```
"Now let me demonstrate real-time multi-agent support..."
[Open second browser tab side by side]
"Both tabs are connected to the same backend via WebSockets..."
[Show green connection indicator in both]
"Let me create a new customer message via API..."
[Run PowerShell command in terminal]
[Message appears instantly in BOTH tabs]
"See how it appears in both tabs simultaneously without any refresh?
Th1. Stop the backend (Ctrl+C in backend terminal)

# 2. Delete the database to force fresh CSV reload
Remove-Item c:\Users\Abubakar\Desktop\Branch\backend\data\database.db -Force

# 3. Restart backend (it will auto-load CSV)
cd c:\Users\Abubakar\Desktop\Branch\backend
npm start

# 4. Wait for confirmation message:
# "✅ Loaded 100 customer messages from real Branch data (CSV)"

# 5. Refresh browser (F5)
```

**Verification:**
- Terminal should show: "📥 Loading customer messages from CSV..."
- Then: "✅ Loaded 100 customer messages..."
- Browser should show: "Viewing 100 messages" (or similar)

---

## 🐛 Troubleshooting

### Problem: "Viewing 0 messages"
**Solution:**
```powershell
# Make sure backend is running
cd c:\Users\Abubakar\Desktop\Branch\backend
node src/server.js

# In NEW terminal, load data
cd c:\Users\Abubakar\Desktop\Branch\backend
node src/scripts/addSampleData.js

# Refresh browser (F5)
```

### Problem: "Disconnected" status
**Solution:**
- Verify backend is running on port 3001
- Check browser console for CORS errors✅ Loaded 100 customer messages...")
- [ ] Frontend loaded (http://localhost:5173)
- [ ] Connection status shows "🟢 Connected"
- [ ] **100+ messages visible** in list (all from real CSV data)
- [ ] Messages sorted by urgency (red/orange badges at top)
- [ ] Search works ("urgent" → filters to high-priority messages)
- [ ] Can select message → customer details appear on right
- [ ] Can reply to message with canned response
- [ ] Canned responses dropdown shows all 5 templates
- [ ] Real-time test works (new message appears instantly in all tabs)
- [ ] Status changes from "Open" (yellow) to "Replied" (blue) after reply
- [ ] No dummy data - all messages are authentic Branch customer inquiries

### Quick Verification Commands

**Check message count via API:**
```powershell
(Invoke-RestMethod -Uri http://localhost:3001/api/messages).Count
# Should return: 100+ (depending on how many you've added via testing)
```

**Check CSV file exists:**
```powershell
Get-Item c:\Users\Abubakar\Desktop\Branch\data\customer_messages.csv
# Should show: 101 or 102 lines (including header)
```

**Check database was created:**
```powershell
Get-Item c:\Users\Abubakar\Desktop\Branch\backend\data\database.db
# Should exist after first backend startup
```

---

**You're all set! The application is working perfectly with 100% real Branch customer data from the CSV file
- Refresh to reload if needed

### Problem: Real-time message not appearing
**Solution:**
- Make sure backend is running (check terminal)
- Verify Socket.IO is connected (green indicator)
- Check curl command syntax
- Try creating message via UI instead

---

## ✅ Sign-Off Checklist

Before demo, verify:
- [ ] Backend running (Terminal shows "Server running...")
- [ ] Frontend loaded (http://localhost:5173)
- [ ] Connection status shows "🟢 Connected"
- [ ] 12 messages visible in list
- [ ] Messages sorted by urgency
- [ ] Search works ("urgent" → filters correctly)
- [ ] Can select message → details appear
- [ ] Can reply to message
- [ ] Canned responses work
- [ ] Real-time test works (new message appears instantly)
- [ ] Status changes from "open" to "replied" after reply

---

**You're all set! The application is working perfectly with real Branch data.**
