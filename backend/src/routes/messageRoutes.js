import express from 'express';
import {
  getMessages,
  getMessage,
  addMessage,
  replyToMessage,
  getCanned,
  search
} from '../controllers/messageController.js';

const router = express.Router();

router.get('/messages', getMessages);
router.get('/messages/search', search);
router.get('/messages/:id', getMessage);
router.post('/messages', addMessage);
router.post('/messages/:id/reply', replyToMessage);
router.get('/canned-responses', getCanned);

export default router;
