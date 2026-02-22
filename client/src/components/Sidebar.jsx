import React from 'react';
import { NavLink } from 'react-router-dom';

const ADMIN_NAV_ITEMS = [
  { to: '/admin', label: '📊 Dashboard', end: true },
  { to: '/admin/records', label: '📋 Records' },
  { to: '/admin/entry', label: '🧼 Manage Entry' },
  { to: '/admin/customers', label: '🧑‍💼 Customers' },
  { to: '/admin/employees', label: '👨‍🔧 Employees' },
  { to: '/admin/bags', label: '🏷️ Bags' },
  { to: '/admin/profile', label: '👤 Profile' },
];

const EMPLOYEE_NAV_ITEMS = [
  { to: '/employee', label: '📊 Dashboard', end: true },
  { to: '/employee/entry', label: '🧼 Entry' },
  { to: '/employee/records', label: '📋 Records' },
  { to: '/employee/profile', label: '👤 Profile' },
];


function Sidebar({ role, isOpen, onToggle }) {
  const items = role === 'admin' ? ADMIN_NAV_ITEMS : EMPLOYEE_NAV_ITEMS;

  const handleLinkClick = () => {
    if (window.innerWidth <= 768 && isOpen) {
      onToggle();
    }
  };

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <span className="sidebar__logo">🧺</span>
        {isOpen && <span className="sidebar__name">Washy</span>}
      </div>

      <nav className="sidebar__nav">
        {items.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={handleLinkClick}
            className={({ isActive }) =>
              `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
            }
          >
            <span className="sidebar__link-icon">{label.split(' ')[0]}</span>
            {isOpen && (
              <span className="sidebar__link-text">{label.split(' ').slice(1).join(' ')}</span>
            )}
          </NavLink>
        ))}
      </nav>

      <button className="sidebar__toggle" onClick={onToggle} title="Toggle sidebar">
        {isOpen ? '◀' : '▶'}
      </button>
    </aside>
  );
}

export default Sidebar;
