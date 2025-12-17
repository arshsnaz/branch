import { useState, useEffect } from 'react';
import './App.css';
import MessageList from './components/MessageList';
import MessageDetail from './components/MessageDetail';
import { fetchMessages, searchMessages, useSocket, onNewMessage, onMessageReplied } from './api';

function App() {
  const [messages, setMessages] = useState([]);
  const [selectedMessageId, setSelectedMessageId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [agentName] = useState(localStorage.getItem('agentName') || 'Agent');
  const [showToast, setShowToast] = useState(false);

  const { socket, connected } = useSocket(agentName);

  useEffect(() => {
    loadMessages();
  }, []);

  useEffect(() => {
    if (connected) {
      onNewMessage((newMessage) => {
        setMessages(prev => [newMessage, ...prev]);
        showSuccessToast();
      });

      onMessageReplied(({ messageId, message }) => {
        setMessages(prev => prev.map(m => m.id === messageId ? message : m));
      });
    }
  }, [connected]);

  const loadMessages = async () => {
    try {
      setLoading(true);
      const data = await fetchMessages();
      setMessages(data);
    } catch (error) {
      console.error('Error loading messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (!query.trim()) {
      loadMessages();
      return;
    }

    try {
      setLoading(true);
      const data = await searchMessages(query);
      setMessages(data);
    } catch (error) {
      console.error('Error searching messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const showSuccessToast = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleReplySuccess = () => {
    showSuccessToast();
    loadMessages();
  };

  return (
    <div className="app">
      <header className="header">
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h1>🏢 Branch CS Agent Portal</h1>
          <p>
            <span style={{ 
              display: 'inline-block', 
              width: '8px', 
              height: '8px', 
              borderRadius: '50%',
              backgroundColor: connected ? '#48bb78' : '#f56565',
              marginRight: '0.5rem',
              animation: connected ? 'pulse 2s infinite' : 'none'
            }}></span>
            {connected ? '🟢 Connected' : '🔴 Disconnected'} • Viewing <strong>{messages.length}</strong> message{messages.length !== 1 ? 's' : ''}
          </p>
        </div>
      </header>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>

      <div className="main-content">
        <div className="sidebar">
          <div className="search-bar">
            <input
              type="text"
              placeholder="🔍 Search by name or message..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>
          <MessageList
            messages={messages}
            selectedId={selectedMessageId}
            onSelect={setSelectedMessageId}
            loading={loading}
          />
        </div>

        <MessageDetail
          messageId={selectedMessageId}
          onReplySuccess={handleReplySuccess}
        />
      </div>

      {showToast && (
        <div className="success-toast">
          Reply sent successfully!
        </div>
      )}
    </div>
  );
}

export default App;
