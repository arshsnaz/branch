# Branch CS Messaging - Complete Testing Guide

## 🚀 Step-by-Step Verification & Testing

### STEP 1: Verify Backend is Running ✅

Check if you see these messages in the terminal:
```
✅ Database initialized successfully
🚀 Server running on http://localhost:3001
📡 Socket.IO listening for connections
```

**If not running:**
```powershell
cd c:\Users\Abubakar\Desktop\Branch\backend
node src/server.js
```

### STEP 2: Load Real Customer Messages

Open a **NEW** terminal and run:
```powershell
cd c:\Users\Abubakar\Desktop\Branch\backend
node src/scripts/addSampleData.js
```

You should see:
```
🔄 Initializing database...
✅ Database initialized successfully
📥 Adding sample messages from real Branch data...
  ✓ Added message from Customer 208 (John Smith)
  ✓ Added message from Customer 218 (Jane Johnson)
  ... (and 10 more)
✅ Successfully added 12/12 sample messages
💡 These are real customer messages from Branch International
🎉 Sample data ready! Start the server with: npm start
```

### STEP 3: Refresh the Frontend

Go to your browser (http://localhost:5173) and:
1. Press `F5` or `Ctrl+R` to refresh
2. Wait 2-3 seconds for data to load
3. You should now see **"Viewing 12 messages"** in the header
4. Connection status should change to **"🟢 Connected"**

---

## 🧪 Feature Testing Checklist

### TEST 1: View Messages with Urgency Scoring

**What to check:**
- [ ] Message list appears on the left side
- [ ] 12 messages are displayed
- [ ] Messages are sorted by urgency (highest to lowest)
- [ ] Color badges show urgency levels:
  - 🔴 **Red (5)** = Critical - "I urgently need the cash"
  - 🟠 **Orange (4)** = High
  - 🟡 **Yellow (3)** = Medium
  - 🟢 **Green (2)** = Low
  - ⚪ **Gray (1)** = Normal

**Sample messages in order:**
1. Customer 2884: "I hv my transaction messages with me y am i not approved to this time? **I urgently need the cash**" → **Critical (5)**
2. Customer 208: "**Why was my application rejected**" → **High (4)**
3. Customer 779: "I Still not satisfied. I am still asking for a review" → **High (4)**

---

### TEST 2: Search Functionality

**Test Search 1: Search for "urgent"**
1. Type `urgent` in the search box
2. Expected: Only messages containing "urgent" or "urgently" appear
3. You should see: Customer 2884's message appears first
4. Count should reduce (fewer messages shown)

**Test Search 2: Search for "rejected"**
1. Clear the search and type `rejected`
2. Expected: Messages about rejections appear
3. You should see: Customer 208, 779, 2126, 6054, 7837 messages
4. All have "rejected" in the text

**Test Search 3: Search for customer name**
1. Clear and type `Emily` (one of the generated names)
2. Expected: Messages from that customer appear
3. Test with different names from the list

**Test Search 4: Empty search**
1. Clear the search box completely
2. Expected: All 12 messages reappear
3. Should return to full list

---

### TEST 3: View Message Details

**For each message, click and verify:**

**Message 1: Customer 2884 (Most Urgent - Score 5)**
- Click on the message in the left panel
- Right panel should show:
  - ✅ Customer name: Robert Miller
  - ✅ Customer ID: 2884
  - ✅ Urgency badge: **Critical** (Red/5)
  - ✅ Full message text
  - ✅ Timestamp: 2017-02-01 07:56:47
  - ✅ No replies yet (empty thread)

**Message 2: Customer 208 (Score 4)**
- Click to view details
- Notice it has multiple messages from same customer
- Verify all messages from this customer thread appear

**Message 3: Customer 5000 (Long detailed message)**
- Verify the full multi-line message displays
- Check timestamp formatting
- Confirm urgency scoring on longer text

---

### TEST 4: Reply to a Message

**Step-by-step:**

1. **Select Message:** Click Customer 2884's message: "I urgently need the cash"

2. **Enter Your Name:**
   - In the reply section at the bottom, find the text box labeled "Your name"
   - Type: `Sarah` (or any agent name)
   - This saves to browser (localStorage)

3. **Select Canned Response:**
   - Click the dropdown: "Select a canned response..."
   - Choose: **"Checking Disbursement"**
   - Expected: Text box populates with: "We are checking the status of your loan disbursement. Please allow us a few moments to investigate this for you. We will update you shortly."

4. **Customize Reply (Optional):**
   - Add to the end: " Your payment will be processed by EOD."

5. **Send Reply:**
   - Click **"Send Reply"** button
   - Expected: 
     - ✅ Green success toast: "✓ Reply sent successfully!"
     - ✅ Toast disappears after 3 seconds
     - ✅ Message status changes from "Open" to "Replied"
     - ✅ Your reply appears in the thread above

6. **Verify Reply Appears:**
   - In the message thread, you should now see:
     - Original customer message
     - **Your reply** with agent name "Sarah" and timestamp

---

### TEST 5: Real-Time Updates (Most Impressive!)

**This demonstrates live agent synchronization:**

**Setup:**
1. Keep browser window open at http://localhost:5173
2. Open a **second browser tab** (or window) to http://localhost:5173
3. Both tabs should show the same 12 messages

**Test Real-Time Message Creation:**

Open a **NEW terminal** and run:
```powershell
curl -X POST http://localhost:3001/api/messages `
  -H "Content-Type: application/json" `
  -d '{\"customer_id\":\"9999\",\"customer_name\":\"Live Test Customer\",\"message_text\":\"This is a real-time urgent test message about loan disbursement!\",\"timestamp\":\"2025-12-17T10:30:00Z\"}'
```

**What should happen instantly:**
- ✅ Both browser tabs show the new message appear at the top (highest urgency)
- ✅ Message count changes to "Viewing 13 messages"
- ✅ New message has appropriate urgency badge
- ✅ No page refresh needed!
- ✅ This proves Socket.IO real-time communication works

**Expected output in terminal:**
```json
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
- Message: "We're reviewing your application"

**Window 2:**
- Agent name: John
- Reply to Customer 779's message
- Message: "Your review request has been escalated"

**Verify:**
- Each agent can work independently
- Both replies appear in real-time
- No conflicts or data loss

---

## 📊 Expected Results Summary

### Messages Loaded
✅ 12 real Branch customer messages from February 2017
✅ Each with calculated urgency score (1-5)
✅ Sorted by urgency (highest first)

### Urgency Distribution
- **Score 5 (Critical):** 1 message (Customer 2884)
- **Score 4 (High):** 4 messages (Customers 208, 779, 2126, others)
- **Score 3 (Medium):** 4 messages (Payment and approval inquiries)
- **Score 2-1 (Low):** 3 messages (General questions, acknowledgments)

### Features Working
✅ Message list with urgency badges
✅ Search filtering by text
✅ Message detail view
✅ Reply composition and sending
✅ Canned response selection
✅ Real-time updates via Socket.IO
✅ Multi-agent support
✅ Message status tracking (open → replied)

---

## 🎥 Demo Script (For Recording)

### Part 1: Show Real Data (1 minute)
```
"Here we have real Branch customer messages from February 2017. 
Let me search for urgent messages..."
[Type "urgent" → Show filtered results]
"See how the urgency detection automatically identified critical messages."
```

### Part 2: Reply to Customer (2 minutes)
```
"Let me respond to this customer with a canned response..."
[Select message → Click canned response → Send reply]
"Notice the status changed from Open to Replied, and the agent 
name is automatically saved from the browser."
```

### Part 3: Real-Time Sync (1.5 minutes)
```
"Let me open a second browser tab to show multi-agent support..."
[Show both tabs side by side]
"Now let me create a new customer message in real-time..."
[Run curl command in terminal]
"See how it appears instantly in both tabs without any refresh? 
This is Socket.IO real-time synchronization."
```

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
- Check browser console for CORS errors (F12)
- Try refreshing the page
- Make sure `http://localhost:3001` is accessible

### Problem: Search not working
**Solution:**
- Type exact keywords: "urgent", "rejected", "loan", "delay", "payment"
- Clear search to see all messages again
- Check spelling

### Problem: Reply not appearing
**Solution:**
- Make sure you entered both agent name and reply text
- Click "Send Reply" button (not just Enter)
- Check if "Send Reply" button is enabled (blue)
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
