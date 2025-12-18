import initSqlJs from 'sql.js';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbDir = path.join(__dirname, '../../data');
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const dbPath = path.join(dbDir, 'database.db');

let db;

const getDb = async () => {
  if (!db) {
    const SQL = await initSqlJs();
    
    try {
      const buffer = fs.readFileSync(dbPath);
      db = new SQL.Database(buffer);
    } catch (err) {
      // Database doesn't exist yet, create new one
      db = new SQL.Database();
    }
  }
  return db;
};

const saveDb = () => {
  if (db) {
    const data = db.export();
    fs.writeFileSync(dbPath, data);
  }
};

export const initDatabase = async () => {
  const database = await getDb();
  
  database.run(`
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_id TEXT NOT NULL,
      customer_name TEXT NOT NULL,
      message_text TEXT NOT NULL,
      timestamp TEXT NOT NULL,
      urgency_score INTEGER DEFAULT 1,
      status TEXT DEFAULT 'open',
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  database.run(`
    CREATE TABLE IF NOT EXISTS agent_replies (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      message_id INTEGER NOT NULL,
      agent_name TEXT NOT NULL,
      reply_text TEXT NOT NULL,
      timestamp TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (message_id) REFERENCES messages(id)
    )
  `);

  database.run(`
    CREATE TABLE IF NOT EXISTS canned_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT NOT NULL
    )
  `);

  // Create indexes
  try {
    database.run('CREATE INDEX IF NOT EXISTS idx_messages_status ON messages(status)');
    database.run('CREATE INDEX IF NOT EXISTS idx_messages_urgency ON messages(urgency_score DESC)');
    database.run('CREATE INDEX IF NOT EXISTS idx_agent_replies_message ON agent_replies(message_id)');
  } catch (err) {
    // Indexes might already exist
  }

  // Insert default canned messages if table is empty
  const count = database.exec('SELECT COUNT(*) as count FROM canned_messages');
  const rowCount = count[0]?.values[0]?.[0] || 0;
  
  if (rowCount === 0) {
    const cannedMessages = [
      ['Loan Under Review', 'Thank you for contacting Branch. Your loan application is currently under review. Our team is working diligently to process your request and you should receive an update within 24-48 hours.'],
      ['Checking Disbursement', 'We are checking the status of your loan disbursement. Please allow us a few moments to investigate this for you. We will update you shortly.'],
      ['Approval Timeline', 'Loan approvals typically take 1-3 business days. We appreciate your patience as we carefully review your application to ensure the best outcome.'],
      ['Disbursement Delay', 'We sincerely apologize for the delay in your disbursement. Our team is investigating the issue and will prioritize resolving it. You should receive the funds within the next 24 hours.'],
      ['General Assistance', 'Thank you for reaching out to Branch support. How can I assist you with your loan today?'],
    ];

    cannedMessages.forEach(([title, content]) => {
      database.run('INSERT INTO canned_messages (title, content) VALUES (?, ?)', [title, content]);
    });
  }

  // Auto-load CSV data if messages table is empty
  const messagesCount = database.exec('SELECT COUNT(*) as count FROM messages');
  const messagesRowCount = messagesCount[0]?.values[0]?.[0] || 0;

  if (messagesRowCount === 0) {
    console.log('📥 Loading customer messages from CSV...');
    await loadCSVData(database);
  }

  saveDb();
  console.log('✅ Database initialized successfully');
};

// Load CSV data into database
const loadCSVData = async (database) => {
  // CSV file is in backend/data folder (included in deployment)
  const csvPath = path.join(__dirname, '../../data/customer_messages.csv');
  
  if (!fs.existsSync(csvPath)) {
    console.warn('⚠️  CSV file not found at', csvPath);
    return;
  }

  const messages = [];
  const generateCustomerName = (userId) => {
    const firstNames = ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily', 'Robert', 'Lisa', 'James', 'Maria', 'Daniel', 'Patricia', 'Kevin', 'Nancy', 'Brian', 'Linda', 'Mark', 'Susan', 'Paul', 'Karen'];
    const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];
    
    const firstIndex = parseInt(userId) % firstNames.length;
    const lastIndex = Math.floor(parseInt(userId) / firstNames.length) % lastNames.length;
    
    return `${firstNames[firstIndex]} ${lastNames[lastIndex]}`;
  };

  const convertTimestamp = (timestamp) => {
    return new Date(timestamp + ' UTC').toISOString();
  };

  const calculateUrgencyScore = (messageText) => {
    const text = messageText.toLowerCase();
    let score = 1;

    const urgentKeywords = {
      critical: ['urgent', 'urgently', 'emergency', 'asap', 'immediately'],
      high: ['not received', 'delay', 'delayed', 'waiting', "haven't received", 'disbursement'],
      medium: ['approval', 'loan', 'help', 'check', 'status'],
    };

    for (const keyword of urgentKeywords.critical) {
      if (text.includes(keyword)) score += 2;
    }
    for (const keyword of urgentKeywords.high) {
      if (text.includes(keyword)) score += 1;
    }
    for (const keyword of urgentKeywords.medium) {
      if (text.includes(keyword)) score += 0.5;
    }

    return Math.min(Math.round(score), 5);
  };

  return new Promise((resolve) => {
    const lines = fs.readFileSync(csvPath, 'utf-8').split('\n');
    const headers = lines[0].split(',');
    
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      
      // Simple CSV parsing (handles quoted fields)
      const regex = /("([^"]*)"|[^,]+)/g;
      const values = [];
      let match;
      while ((match = regex.exec(line)) !== null) {
        values.push(match[2] || match[1]);
      }
      
      if (values.length < 3) continue;

      const userId = values[0].trim();
      const timestamp = values[1].trim();
      const messageBody = values[2].trim().replace(/^"|"$/g, '');

      const urgencyScore = calculateUrgencyScore(messageBody);

      try {
        database.run(
          `INSERT INTO messages (customer_id, customer_name, message_text, timestamp, urgency_score, status)
           VALUES (?, ?, ?, ?, ?, 'open')`,
          [
            userId,
            generateCustomerName(userId),
            messageBody,
            convertTimestamp(timestamp),
            urgencyScore
          ]
        );
      } catch (err) {
        // Duplicate or error, skip
      }
    }

    const result = database.exec('SELECT COUNT(*) as count FROM messages');
    const messageCount = result[0]?.values[0]?.[0] || 0;
    console.log(`✅ Loaded ${messageCount} customer messages from real Branch data (CSV)`);
    resolve();
  });
};

export { getDb, saveDb };
export default { getDb, saveDb };

