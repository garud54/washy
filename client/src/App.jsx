import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './routes/Login';
import Register from './routes/Register';
import AdminDashboard from './routes/AdminDashboard';
import EmployeeDashboard from './routes/EmployeeDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import Toast from './components/Toast';
import { getSession } from './utils/auth';

export const ToastContext = React.createContext(null);

function App() {
  const [toast, setToast] = useState(null);
  const [user, setUser] = useState(getSession());

  useEffect(() => {
    // Sync user state across tab navigation
    const handleStorage = () => setUser(getSession());
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => setToast(null), 3500);
  };

  return (
    <ToastContext.Provider value={showToast}>
      <Router>
        <Routes>
          {/* Public route */}
          <Route
            path="/login"
            element={
              user ? (
                <Navigate to={user.role === 'admin' ? '/admin' : '/employee'} replace />
              ) : (
                <Login onLogin={setUser} />
              )
            }
          />

          <Route
            path="/register"
            element={
              user ? (
                <Navigate to={user.role === 'admin' ? '/admin' : '/employee'} replace />
              ) : (
                <Register />
              )
            }
          />

          {/* Admin routes */}
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute allowedRole="admin">
                <AdminDashboard onLogout={() => setUser(null)} />
              </ProtectedRoute>
            }
          />

          {/* Employee routes */}
          <Route
            path="/employee/*"
            element={
              <ProtectedRoute allowedRole="employee">
                <EmployeeDashboard onLogout={() => setUser(null)} />
              </ProtectedRoute>
            }
          />

          {/* Default redirect */}
          <Route
            path="*"
            element={
              user ? (
                <Navigate to={user.role === 'admin' ? '/admin' : '/employee'} replace />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
        </Routes>

        {toast && <Toast message={toast.message} type={toast.type} key={toast.id} />}
      </Router>
    </ToastContext.Provider>
  );
}

export default App;
