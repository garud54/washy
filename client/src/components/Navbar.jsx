import React from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { logout } from '../utils/auth';

function Navbar({ user, onLogout, onMenuClick, role = 'employee' }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    if (onLogout) onLogout();
    navigate('/login');
  };

  // Unified topbar for both roles since both now use Sidebar
  return (
    <header className="topbar">
      <div className="topbar__left">
        <button 
          className="mobile-menu-btn" 
          onClick={onMenuClick}
          aria-label="Toggle Menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
        <span className="topbar__logo">
          {role === 'admin' ? 'Dashboard' : 'Employee Portal'}
        </span>
      </div>
      <div className="topbar__right">
        <div className="topbar__user">
          <span className={`topbar__avatar ${role === 'employee' ? 'emp-avatar' : ''}`}>
            {user?.name?.charAt(0).toUpperCase()}
          </span>
          <span className="topbar__name">{user?.name}</span>
          <span className={`badge badge--${role}`}>{role === 'admin' ? 'Admin' : 'Employee'}</span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
