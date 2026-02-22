import React, { useState } from 'react';
import { getSession, logout } from '../utils/auth';
import { getUsers, addUser, deleteUser } from '../utils/storage';

function Profile({ onLogout }) {
  const currentUser = getSession();
  const [users, setUsers] = useState(getUsers());

  const handleLogout = () => {
    logout();
    if (onLogout) onLogout();
  };

  const isAdmin = currentUser?.role === 'admin';

  return (
    <div className="profile-container">
      <div className="card profile-header-card">
        <div className="profile-avatar-lg">
          {currentUser?.name?.charAt(0).toUpperCase()}
        </div>
        <div className="profile-info">
          <h1 className="profile-name">{currentUser?.name}</h1>
          <p className="profile-email">{currentUser?.email}</p>
          <span className={`badge badge--${currentUser?.role}`}>
            {currentUser?.role === 'admin' ? 'Admin' : 'Employee'}
          </span>
        </div>
        <button className="btn btn--outline btn--danger-hover" onClick={handleLogout}>
          Sign Out
        </button>
      </div>

      {isAdmin && (
        <div className="card" style={{ marginTop: '24px' }}>
            <div className="card__header">
                <h2 className="card__title">👥 User Management</h2>
            </div>
            <div className="table-wrapper">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(u => (
                            <tr key={u.id}>
                                <td>{u.name}</td>
                                <td>{u.email}</td>
                                <td><span className={`badge badge--${u.role}`}>{u.role}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
      )}
    </div>
  );
}

export default Profile;
