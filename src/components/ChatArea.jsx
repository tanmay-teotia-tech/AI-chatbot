import { useEffect, useRef } from 'react';
import { Bot, User } from 'lucide-react';
import './ChatArea.css';

export default function ChatArea({ messages, isTyping }) {
  const endOfMessagesRef = useRef(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div className="chat-area">
      {messages.length === 0 ? (
        <div className="empty-state">
          <Bot size={48} className="empty-icon" />
          <h2>How can I help you today?</h2>
          <p>Send a message to start the conversation.</p>
        </div>
      ) : (
        <div className="messages-container">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`message-wrapper animate-entrance ${msg.role === 'user' ? 'user-wrapper' : 'ai-wrapper'}`}
            >
              <div className={`avatar ${msg.role}`}>
                {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
              </div>
              <div className={`message-bubble ${msg.role}`}>
                <p>{msg.content}</p>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="message-wrapper ai-wrapper animate-entrance">
              <div className="avatar ai">
                <Bot size={20} />
              </div>
              <div className="message-bubble ai typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          )}
          <div ref={endOfMessagesRef} />
        </div>
      )}
    </div>
  );
}
