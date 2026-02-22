import React from 'react';
import { Navigate } from 'react-router-dom';
import { getSession } from '../utils/auth';

function ProtectedRoute({ children, allowedRole }) {
  const user = getSession();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && user.role !== allowedRole) {
    // Redirect to correct dashboard based on role
    const redirect = user.role === 'admin' ? '/admin' : '/employee';
    return <Navigate to={redirect} replace />;
  }

  return children;
}

export default ProtectedRoute;
