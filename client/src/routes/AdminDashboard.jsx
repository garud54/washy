import React, { useState, useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import RecordTable from '../components/RecordTable';
import LaundryForm from '../components/LaundryForm';
import EmployeeManager from '../components/EmployeeManager';
import CustomerManager from '../components/CustomerManager';
import BagManager from '../components/BagManager';
import EntryManager from '../components/EntryManager';
import Profile from '../components/Profile';
import { getSession } from '../utils/auth';
import { getRecords, getCustomers, getBags } from '../utils/storage';

function DashboardOverview() {
  const records = getRecords();
  const customers = getCustomers();
  const bags = getBags();

  const added = records.filter((r) => r.status === 'Added').length;
  const washed = records.filter((r) => r.status === 'Washed').length;
  const pressed = records.filter((r) => r.status === 'Pressed').length;
  const completed = records.filter((r) => r.status === 'Completed').length;
  const available = bags.filter((b) => !b.isAssigned).length;

  const stats = [
    { label: 'Total Records', value: records.length, icon: '📋', color: 'stat--blue' },
    { label: 'Customers', value: customers.length, icon: '🧑‍💼', color: 'stat--purple' },
    { label: 'Added', value: added, icon: '📥', color: 'stat--orange' },
    { label: 'Washed', value: washed, icon: '🫧', color: 'stat--cyan' },
    { label: 'Pressed', value: pressed, icon: '🔥', color: 'stat--warning' },
    { label: 'Completed', value: completed, icon: '✅', color: 'stat--green' },
    { label: 'Bags Unassigned', value: available, icon: '🏷️', color: 'stat--gray' },
  ];

  return (
    <div className="dashboard-overview">
      <div className="overview-header">
        <h1 className="overview-title">Welcome back, Admin 👋</h1>
        <p className="overview-subtitle">Here's what's happening in the laundry today.</p>
      </div>
      <div className="stats-grid">
        {stats.map((s) => (
          <div key={s.label} className={`stat-card ${s.color}`}>
            <span className="stat-card__icon">{s.icon}</span>
            <div className="stat-card__body">
              <span className="stat-card__value">{s.value}</span>
              <span className="stat-card__label">{s.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent records preview */}
      <div className="recent-section">
        <RecordTable isAdmin={true} refreshTrigger={Date.now()} />
      </div>
    </div>
  );
}

function AdminDashboard({ onLogout }) {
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
        role="admin" 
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
          role="admin" 
          onMenuClick={() => setSidebarOpen(!sidebarOpen)} 
        />

        <main className="admin-content">
          <Routes>
            <Route index element={<DashboardOverview />} />
            <Route
              path="records"
              element={<RecordTable isAdmin={true} refreshTrigger={refreshKey} />}
            />
            <Route
              path="add"
              element={
                <LaundryForm onSuccess={() => setRefreshKey((k) => k + 1)} />
              }
            />
            <Route path="entry" element={<EntryManager />} />
            <Route path="customers" element={<CustomerManager />} />
            <Route path="employees" element={<EmployeeManager />} />
            <Route path="bags" element={<BagManager />} />
            <Route path="profile" element={<Profile onLogout={onLogout} />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
