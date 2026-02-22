import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ToastContext } from '../App';
import { addUser, getUsers } from '../utils/storage';

function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const showToast = useContext(ToastContext);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError("Passwords don't match");
      return;
    }
    
    setLoading(true);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const users = getUsers();
    if (users.find(u => u.email === form.email)) {
      setError("Email already exists");
      setLoading(false);
      return;
    }

    addUser({
      name: form.name,
      email: form.email,
      password: form.password,
      role: 'admin' // Default role
    });

    showToast('Registration successful! Please login.', 'success');
    navigate('/login');
    setLoading(false);
  };

  return (
    <div className="login-page">
      <div className="login-bg">
        <div className="login-bg__circle login-bg__circle--1" />
        <div className="login-bg__circle login-bg__circle--2" />
        <div className="login-bg__circle login-bg__circle--3" />
      </div>

      <div className="login-card">
        <div className="login-card__header">
          <div className="login-brand">
            <span className="login-brand__icon">🧺</span>
            <h1 className="login-brand__name">Washy</h1>
          </div>
          <p className="login-card__subtitle">Create an Account</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              name="name"
              type="text"
              className="form-input"
              required
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              name="email"
              type="email"
              className="form-input"
              required
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              name="password"
              type="password"
              className="form-input"
              required
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Confirm Password</label>
            <input
              name="confirmPassword"
              type="password"
              className="form-input"
              required
              value={form.confirmPassword}
              onChange={handleChange}
            />
          </div>

          {error && (
            <div className="alert alert--error">
              <span>⚠️</span> {error}
            </div>
          )}

          <button
            type="submit"
            className="btn btn--primary btn--full"
            disabled={loading}
          >
            {loading ? <span className="btn-spinner" /> : 'Register'}
          </button>
        </form>

        <div className="login-card__footer">
          <p>Already have an account? <Link to="/login" style={{color: 'var(--primary)'}}>Sign In</Link></p>
        </div>
      </div>
    </div>
  );
}

export default Register;
