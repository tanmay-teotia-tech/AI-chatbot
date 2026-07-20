import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import MessageInput from './components/MessageInput';
import { getMockAiResponse } from './utils/ai';
import { Menu } from 'lucide-react';
import './App.css';

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });
  
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('chatHistory');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [isTyping, setIsTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    document.documentElement.className = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('chatHistory', JSON.stringify(messages));
  }, [messages]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleSendMessage = async (content) => {
    const userMsg = { id: Date.now().toString(), role: 'user', content };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    try {
      const aiResponseContent = await getMockAiResponse(content);
      const aiMsg = { id: (Date.now() + 1).toString(), role: 'ai', content: aiResponseContent };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error("Failed to get AI response", error);
    } finally {
      setIsTyping(false);
    }
  };

  const handleClearHistory = () => {
    setMessages([]);
    localStorage.removeItem('chatHistory');
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className="app-container">
      {/* Mobile Header */}
      <div className="mobile-header">
        <button className="menu-btn" onClick={() => setSidebarOpen(true)}>
          <Menu size={24} />
        </button>
        <h1 className="mobile-title">AI Chat</h1>
      </div>

      {/* Sidebar Overlay for Mobile */}
      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar Wrapper */}
      <div className={`sidebar-wrapper ${sidebarOpen ? 'open' : ''}`}>
        <Sidebar 
          theme={theme} 
          toggleTheme={toggleTheme} 
          onClearHistory={handleClearHistory} 
        />
      </div>
      
      {/* Main Chat Area */}
      <div className="main-content">
        <ChatArea messages={messages} isTyping={isTyping} />
        <MessageInput onSendMessage={handleSendMessage} isTyping={isTyping} />
      </div>
    </div>
  );
}

export default App;
