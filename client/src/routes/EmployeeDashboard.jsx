import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import EntryManager from '../components/EntryManager';
import RecordTable from '../components/RecordTable';
import CustomerManager from '../components/CustomerManager';
import { getSession } from '../utils/auth';
import { getRecords } from '../utils/storage';

import Profile from '../components/Profile';

function EmployeeHome({ refreshKey }) {
  const records = getRecords();
  const added = records.filter((r) => r.status === 'Added').length;
  const washed = records.filter((r) => r.status === 'Washed').length;
  const pressed = records.filter((r) => r.status === 'Pressed').length;
  const completed = records.filter((r) => r.status === 'Completed').length;

  return (
    <div className="emp-home">
      <div className="emp-home__welcome">
        <h1>My Laundry Tasks 🧺</h1>
        <p>Manage daily laundry operations.</p>
      </div>
      <div className="stats-grid">
        <div className="stat-card stat--orange">
          <span className="stat-card__icon">📥</span>
          <div className="stat-card__body">
            <span className="stat-card__value">{added}</span>
            <span className="stat-card__label">Added</span>
          </div>
        </div>
        <div className="stat-card stat--cyan">
          <span className="stat-card__icon">🫧</span>
          <div className="stat-card__body">
            <span className="stat-card__value">{washed}</span>
            <span className="stat-card__label">Washed</span>
          </div>
        </div>
        <div className="stat-card stat--warning">
          <span className="stat-card__icon">🔥</span>
          <div className="stat-card__body">
            <span className="stat-card__value">{pressed}</span>
            <span className="stat-card__label">Pressed</span>
          </div>
        </div>
        <div className="stat-card stat--green">
          <span className="stat-card__icon">✅</span>
          <div className="stat-card__body">
            <span className="stat-card__value">{completed}</span>
            <span className="stat-card__label">Completed</span>
          </div>
        </div>
      </div>
      
      <div style={{ marginTop: '32px' }}>
        <h3>Recent Activity</h3>
        <RecordTable isAdmin={false} refreshTrigger={refreshKey} />
      </div>
    </div>
  );
}

function EmployeeDashboard({ onLogout }) {
  const user = getSession();
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth > 768);
  const [refreshKey, setRefreshKey] = useState(0);

  // Handle responsive sidebar on resize
  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className={`admin-layout ${sidebarOpen ? '' : 'admin-layout--collapsed'}`}>
      <Sidebar 
        role="employee" 
        isOpen={sidebarOpen} 
        onToggle={() => setSidebarOpen(!sidebarOpen)} 
      />
      
      {sidebarOpen && (
        <div className="mobile-backdrop" onClick={() => setSidebarOpen(false)} />
      )}
      
      <div className="admin-main">
        <Navbar 
          user={user} 
          onLogout={onLogout} 
          role="employee" 
          onMenuClick={() => setSidebarOpen(!sidebarOpen)} 
        />
        
        <main className="admin-content">
          <Routes>
            <Route
              index
              element={<EmployeeHome refreshKey={refreshKey} />}
            />
            <Route 
              path="entry" 
              element={<EntryManager />} 
            />
            <Route 
              path="records" 
              element={<RecordTable isAdmin={false} refreshTrigger={refreshKey} />} 
            />
            <Route 
              path="customers" 
              element={<CustomerManager />} 
            />
            <Route path="profile" element={<Profile onLogout={onLogout} />} />
            <Route path="*" element={<Navigate to="/employee" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default EmployeeDashboard;
