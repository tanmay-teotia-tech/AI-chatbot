import { MessageSquare, Sun, Moon, Trash2 } from 'lucide-react';
import './Sidebar.css';

export default function Sidebar({ theme, toggleTheme, onClearHistory }) {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo-container">
          <MessageSquare size={24} className="logo-icon" />
          <h1 className="logo-text">AI Chat</h1>
        </div>
      </div>
      
      <div className="sidebar-content">
        <p className="sidebar-section-title">Actions</p>
        <button className="sidebar-btn" onClick={onClearHistory}>
          <Trash2 size={18} />
          <span>Clear History</span>
        </button>
      </div>

      <div className="sidebar-footer">
        <button className="theme-toggle-btn" onClick={toggleTheme}>
          {theme === 'dark' ? (
            <>
              <Sun size={20} />
              <span>Light Mode</span>
            </>
          ) : (
            <>
              <Moon size={20} />
              <span>Dark Mode</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
