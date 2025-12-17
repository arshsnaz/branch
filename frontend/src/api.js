import { useState, useEffect } from 'react';
import io from 'socket.io-client';

// Dynamically determine API and Socket URLs based on environment
const isDev = window.location.hostname === 'localhost';
const API_BASE = isDev 
  ? 'http://localhost:3001' 
  : (import.meta.env.VITE_API_URL || 'https://branchinternational.up.railway.app');
const API_URL = `${API_BASE}/api`;
const SOCKET_URL = API_BASE;

let socket;

export const useSocket = (agentName) => {
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    socket = io(SOCKET_URL);

    socket.on('connect', () => {
      setConnected(true);
      socket.emit('agent_join', { agentName });
    });

    socket.on('disconnect', () => {
      setConnected(false);
    });

    return () => {
      socket.disconnect();
    };
  }, [agentName]);

  return { socket, connected };
};

export const onNewMessage = (callback) => {
  if (socket) {
    socket.on('new_message', callback);
  }
};

export const onMessageReplied = (callback) => {
  if (socket) {
    socket.on('message_replied', callback);
  }
};

export const fetchMessages = async (filters = {}) => {
  const params = new URLSearchParams(filters);
  const response = await fetch(`${API_URL}/messages?${params}`);
  const data = await response.json();
  if (!data.success) throw new Error(data.error);
  return data.data;
};

export const fetchMessage = async (id) => {
  const response = await fetch(`${API_URL}/messages/${id}`);
  const data = await response.json();
  if (!data.success) throw new Error(data.error);
  return data.data;
};

export const searchMessages = async (query) => {
  const response = await fetch(`${API_URL}/messages/search?q=${encodeURIComponent(query)}`);
  const data = await response.json();
  if (!data.success) throw new Error(data.error);
  return data.data;
};

export const replyToMessage = async (messageId, agentName, replyText) => {
  const response = await fetch(`${API_URL}/messages/${messageId}/reply`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ agent_name: agentName, reply_text: replyText })
  });
  const data = await response.json();
  if (!data.success) throw new Error(data.error);
  return data.data;
};

export const fetchCannedMessages = async () => {
  const response = await fetch(`${API_URL}/canned-responses`);
  const data = await response.json();
  if (!data.success) throw new Error(data.error);
  return data.data;
};
