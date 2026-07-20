import { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';
import './MessageInput.css';

export default function MessageInput({ onSendMessage, isTyping }) {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !isTyping) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  return (
    <div className="input-container">
      <form onSubmit={handleSubmit} className="input-form">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message here..."
          disabled={isTyping}
          className="message-input"
        />
        <button 
          type="submit" 
          disabled={!message.trim() || isTyping}
          className="send-button"
        >
          {isTyping ? (
            <Loader2 className="icon-spin" size={20} />
          ) : (
            <Send size={20} />
          )}
        </button>
      </form>
    </div>
  );
}
