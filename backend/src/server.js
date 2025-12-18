import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { initDatabase } from './db/database.js';
import messageRoutes from './routes/messageRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST']
  }
});

const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Make io accessible in routes
app.use((req, res, next) => {
  req.io = io;
  next();
});

// Initialize database
await initDatabase();

// Serve frontend static files
// Try multiple possible paths
let frontendPath;
const possiblePaths = [
  path.resolve(__dirname, '../../frontend/dist'),           // When root is backend
  path.resolve(__dirname, '../frontend/dist'),              // Alternative
  path.resolve('./frontend/dist'),                          // From repo root
  '/app/frontend/dist'                                       // Railway default
];

for (const tryPath of possiblePaths) {
  if (fs.existsSync(tryPath)) {
    frontendPath = tryPath;
    console.log(`✅ Found frontend at: ${frontendPath}`);
    break;
  }
}

if (!frontendPath) {
  console.warn(`⚠️  Frontend dist folder not found at any of these locations:`);
  possiblePaths.forEach(p => console.warn(`   - ${p}`));
  frontendPath = possiblePaths[0]; // Use default anyway
}

console.log(`📁 Serving static files from: ${frontendPath}`);
app.use(express.static(frontendPath));

// Routes
app.use('/api', messageRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('🔌 Agent connected:', socket.id);

  socket.on('agent_join', (data) => {
    console.log(`👤 Agent ${data.agentName} joined`);
    socket.agentName = data.agentName;
  });

  socket.on('disconnect', () => {
    console.log('🔌 Agent disconnected:', socket.id);
  });
});

// Fallback to index.html for client-side routing
app.get('*', (req, res) => {
  const indexPath = path.join(frontendPath || possiblePaths[0], 'index.html');
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.status(404).json({ error: 'Frontend not found', searchedPaths: possiblePaths });
  }
});

// Start server
httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 Socket.IO listening for connections`);
});

export { io };
