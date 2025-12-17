import { useState, useEffect } from 'react';
import { fetchMessage, fetchCannedMessages, replyToMessage } from '../api';
import { formatFullTimestamp, getUrgencyLabel } from '../utils';

export default function MessageDetail({ messageId, onReplySuccess }) {
  const [message, setMessage] = useState(null);
  const [cannedMessages, setCannedMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [replyText, setReplyText] = useState('');
  const [agentName, setAgentName] = useState(localStorage.getItem('agentName') || '');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (messageId) {
      loadMessage();
      loadCannedMessages();
    }
  }, [messageId]);

  const loadMessage = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchMessage(messageId);
      setMessage(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadCannedMessages = async () => {
    try {
      const data = await fetchCannedMessages();
      setCannedMessages(data);
    } catch (err) {
      console.error('Error loading canned messages:', err);
    }
  };

  const handleCannedSelect = (e) => {
    const selectedId = e.target.value;
    if (selectedId) {
      const selected = cannedMessages.find(m => m.id === parseInt(selectedId));
      if (selected) {
        setReplyText(selected.content);
      }
    }
  };

  const handleSubmitReply = async (e) => {
    e.preventDefault();
    if (!replyText.trim() || !agentName.trim()) return;

    try {
      setSubmitting(true);
      setError(null);
      localStorage.setItem('agentName', agentName);
      await replyToMessage(messageId, agentName, replyText);
      setReplyText('');
      await loadMessage();
      if (onReplySuccess) {
        onReplySuccess();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (!messageId) {
    return (
      <div className="message-detail">
        <div className="empty-state">
          Select a message to view details and reply
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="message-detail">
        <div className="loading">Loading message...</div>
      </div>
    );
  }

  if (error && !message) {
    return (
      <div className="message-detail">
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="message-detail">
      <div className="detail-header">
        <div className="detail-customer-info">
          <div className="customer-details">
            <h2>{message.customer_name}</h2>
            <p className="customer-id">Customer ID: {message.customer_id}</p>
          </div>
          <span className={`urgency-badge urgency-${message.urgency_score}`}>
            {getUrgencyLabel(message.urgency_score)}
          </span>
        </div>
      </div>

      <div className="message-thread">
        <div className="thread-message">
          <div className="thread-message-header">
            <span className="message-sender">{message.customer_name}</span>
            <span className="message-time">{formatFullTimestamp(message.timestamp)}</span>
          </div>
          <div className="thread-message-body">{message.message_text}</div>
        </div>

        {message.replies && message.replies.map((reply) => (
          <div key={reply.id} className="thread-message">
            <div className="thread-message-header">
              <span className="message-sender">Agent {reply.agent_name}</span>
              <span className="message-time">{formatFullTimestamp(reply.timestamp)}</span>
            </div>
            <div className="thread-message-body">{reply.reply_text}</div>
          </div>
        ))}
      </div>

      <div className="reply-section">
        {error && <div className="error">{error}</div>}
        
        <div className="canned-responses">
          <label htmlFor="canned-select">Quick Responses</label>
          <select id="canned-select" onChange={handleCannedSelect} defaultValue="">
            <option value="">💬 Select a template...</option>
            {cannedMessages.map((msg) => (
              <option key={msg.id} value={msg.id}>
                {msg.title}
              </option>
            ))}
          </select>
        </div>

        <form onSubmit={handleSubmitReply} className="reply-form">
          <textarea
            placeholder="✍️ Type your reply here..."
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            disabled={submitting}
          />
          <div className="reply-actions">
            <input
              type="text"
              placeholder="Your name"
              className="agent-name-input"
              value={agentName}
              onChange={(e) => setAgentName(e.target.value)}
              disabled={submitting}
            />
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!replyText.trim() || !agentName.trim() || submitting}
            >
              {submitting ? '⏳ Sending...' : '📤 Send Reply'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
