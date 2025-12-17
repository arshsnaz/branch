import { formatTimestamp, getUrgencyLabel } from '../utils';

export default function MessageList({ messages, selectedId, onSelect, loading }) {
  if (loading) {
    return <div className="loading">Loading messages...</div>;
  }

  if (!messages || messages.length === 0) {
    return <div className="no-messages">No messages found</div>;
  }

  return (
    <div className="message-list">
      {messages.map((message) => (
        <div
          key={message.id}
          className={`message-item ${selectedId === message.id ? 'active' : ''}`}
          onClick={() => onSelect(message.id)}
        >
          <div className="message-item-header">
            <span className="customer-name">{message.customer_name}</span>
            <span className={`urgency-badge urgency-${message.urgency_score}`}>
              {getUrgencyLabel(message.urgency_score)}
            </span>
          </div>
          <div className="message-preview">{message.message_text}</div>
          <div className="message-meta">
            <span className={`status-badge status-${message.status}`}>
              {message.status === 'open' ? 'Open' : 'Replied'}
            </span>
            <span>{formatTimestamp(message.timestamp)}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
