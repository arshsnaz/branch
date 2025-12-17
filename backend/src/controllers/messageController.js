import {
  getAllMessages,
  getMessageById,
  createMessage,
  createReply,
  getCannedMessages,
  searchMessages
} from '../models/messageModel.js';

export const getMessages = async (req, res) => {
  try {
    const { status, search } = req.query;
    const messages = await getAllMessages({ status, search });
    res.json({ success: true, data: messages });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getMessage = async (req, res) => {
  try {
    const message = await getMessageById(req.params.id);
    if (!message) {
      return res.status(404).json({ success: false, error: 'Message not found' });
    }
    res.json({ success: true, data: message });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const addMessage = async (req, res) => {
  try {
    const { customer_id, customer_name, message_text, timestamp } = req.body;

    if (!customer_id || !customer_name || !message_text) {
      return res.status(400).json({ 
        success: false, 
        error: 'Missing required fields: customer_id, customer_name, message_text' 
      });
    }

    const message = await createMessage({
      customer_id,
      customer_name,
      message_text,
      timestamp: timestamp || new Date().toISOString()
    });

    // Emit socket event for real-time update
    if (req.io) {
      req.io.emit('new_message', message);
    }

    res.status(201).json({ success: true, data: message });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const replyToMessage = async (req, res) => {
  try {
    const { agent_name, reply_text } = req.body;
    const messageId = req.params.id;

    if (!agent_name || !reply_text) {
      return res.status(400).json({ 
        success: false, 
        error: 'Missing required fields: agent_name, reply_text' 
      });
    }

    const reply = await createReply(messageId, agent_name, reply_text);
    const updatedMessage = await getMessageById(messageId);

    // Emit socket event for real-time update
    if (req.io) {
      req.io.emit('message_replied', { messageId, reply, message: updatedMessage });
    }

    res.json({ success: true, data: reply });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getCanned = async (req, res) => {
  try {
    const messages = await getCannedMessages();
    res.json({ success: true, data: messages });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const search = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ success: false, error: 'Search query required' });
    }

    const messages = await searchMessages(q);
    res.json({ success: true, data: messages });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
