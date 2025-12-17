import { getDb, saveDb } from '../db/database.js';

export const calculateUrgencyScore = (messageText) => {
  const text = messageText.toLowerCase();
  let score = 1;

  const urgentKeywords = {
    critical: ['urgent', 'urgently', 'emergency', 'asap', 'immediately'],
    high: ['not received', 'delay', 'delayed', 'waiting', "haven't received", 'disbursement'],
    medium: ['approval', 'loan', 'help', 'check', 'status'],
  };

  // Critical keywords add 2 points
  for (const keyword of urgentKeywords.critical) {
    if (text.includes(keyword)) {
      score += 2;
    }
  }

  // High priority keywords add 1 point
  for (const keyword of urgentKeywords.high) {
    if (text.includes(keyword)) {
      score += 1;
    }
  }

  // Medium priority keywords add 0.5 points
  for (const keyword of urgentKeywords.medium) {
    if (text.includes(keyword)) {
      score += 0.5;
    }
  }

  // Cap at 5
  return Math.min(Math.round(score), 5);
};

export const getAllMessages = async (filters = {}) => {
  const db = await getDb();
  
  let query = `
    SELECT 
      m.*,
      COUNT(ar.id) as reply_count
    FROM messages m
    LEFT JOIN agent_replies ar ON m.id = ar.message_id
  `;

  const conditions = [];
  const params = [];

  if (filters.status) {
    conditions.push('m.status = ?');
    params.push(filters.status);
  }

  if (filters.search) {
    conditions.push('(m.message_text LIKE ? OR m.customer_name LIKE ?)');
    params.push(`%${filters.search}%`, `%${filters.search}%`);
  }

  if (conditions.length > 0) {
    query += ' WHERE ' + conditions.join(' AND ');
  }

  query += ' GROUP BY m.id ORDER BY m.urgency_score DESC, m.timestamp DESC';

  const result = db.exec(query, params);
  if (!result || result.length === 0) return [];
  
  const columns = result[0].columns;
  const rows = result[0].values;
  
  return rows.map(row => {
    const obj = {};
    columns.forEach((col, idx) => {
      obj[col] = row[idx];
    });
    return obj;
  });
};

export const getMessageById = async (id) => {
  const db = await getDb();
  
  const messageResult = db.exec('SELECT * FROM messages WHERE id = ?', [id]);
  if (!messageResult || messageResult.length === 0) return null;
  
  const columns = messageResult[0].columns;
  const row = messageResult[0].values[0];
  
  const message = {};
  columns.forEach((col, idx) => {
    message[col] = row[idx];
  });

  const repliesResult = db.exec('SELECT * FROM agent_replies WHERE message_id = ? ORDER BY timestamp ASC', [id]);
  const replies = [];
  
  if (repliesResult && repliesResult.length > 0) {
    const replyColumns = repliesResult[0].columns;
    repliesResult[0].values.forEach(replyRow => {
      const reply = {};
      replyColumns.forEach((col, idx) => {
        reply[col] = replyRow[idx];
      });
      replies.push(reply);
    });
  }
  
  return { ...message, replies };
};

export const createMessage = async (messageData) => {
  const db = await getDb();
  const urgencyScore = calculateUrgencyScore(messageData.message_text);
  
  db.run(
    `INSERT INTO messages (customer_id, customer_name, message_text, timestamp, urgency_score, status)
     VALUES (?, ?, ?, ?, ?, 'open')`,
    [
      messageData.customer_id,
      messageData.customer_name,
      messageData.message_text,
      messageData.timestamp || new Date().toISOString(),
      urgencyScore
    ]
  );

  saveDb();
  
  // Get the last inserted ID
  const result = db.exec('SELECT last_insert_rowid() as id');
  const lastId = result[0].values[0][0];
  
  return getMessageById(lastId);
};

export const createReply = async (messageId, agentName, replyText) => {
  const db = await getDb();
  
  db.run(
    `INSERT INTO agent_replies (message_id, agent_name, reply_text)
     VALUES (?, ?, ?)`,
    [messageId, agentName, replyText]
  );

  // Update message status to 'replied'
  db.run('UPDATE messages SET status = ? WHERE id = ?', ['replied', messageId]);
  
  saveDb();
  
  const result = db.exec('SELECT last_insert_rowid() as id');
  const lastId = result[0].values[0][0];

  return {
    id: lastId,
    message_id: messageId,
    agent_name: agentName,
    reply_text: replyText,
    timestamp: new Date().toISOString()
  };
};

export const getCannedMessages = async () => {
  const db = await getDb();
  const result = db.exec('SELECT * FROM canned_messages ORDER BY title');
  
  if (!result || result.length === 0) return [];
  
  const columns = result[0].columns;
  const rows = result[0].values;
  
  return rows.map(row => {
    const obj = {};
    columns.forEach((col, idx) => {
      obj[col] = row[idx];
    });
    return obj;
  });
};

export const searchMessages = async (searchTerm) => {
  return getAllMessages({ search: searchTerm });
};
