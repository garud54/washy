import React, { useState, useEffect, useContext } from 'react';
import { getUsers, addUser, deleteUser, getUserByEmail } from '../utils/storage';
import { validateEmployeeForm } from '../utils/validation';
import { ToastContext } from '../App';

function EmployeeManager() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const showToast = useContext(ToastContext);

  const loadEmployees = () => {
    const all = getUsers();
    setEmployees(all.filter((u) => u.role === 'employee'));
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { valid, errors: vErrors } = validateEmployeeForm(form);
    if (!valid) { setErrors(vErrors); return; }

    // Check email uniqueness
    if (getUserByEmail(form.email)) {
      setErrors((prev) => ({ ...prev, email: 'This email is already registered' }));
      return;
    }

    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 300));
    addUser({ ...form, role: 'employee' });
    setSubmitting(false);
    showToast(`Employee "${form.name}" added!`, 'success');
    setForm({ name: '', email: '', password: '' });
    setErrors({});
    setShowForm(false);
    loadEmployees();
  };

  const handleDelete = (emp) => {
    if (!window.confirm(`Remove employee "${emp.name}"?`)) return;
    deleteUser(emp.id);
    showToast(`Employee "${emp.name}" removed.`, 'success');
    loadEmployees();
  };

  return (
    <div className="card">
      <div className="card__header">
        <div>
          <h2 className="card__title">👨‍🔧 Employee Management</h2>
          <p className="card__subtitle">{employees.length} employee{employees.length !== 1 ? 's' : ''} registered</p>
        </div>
        <button className="btn btn--primary btn--sm" onClick={() => setShowForm((v) => !v)}>
          {showForm ? '✕ Cancel' : '+ Add Employee'}
        </button>
      </div>

      {showForm && (
        <form className="inline-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Full Name <span className="required">*</span></label>
              <input name="name" className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                placeholder="Jane Smith" value={form.name} onChange={handleChange} />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Email <span className="required">*</span></label>
              <input name="email" type="email" className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                placeholder="jane@washy.com" value={form.email} onChange={handleChange} />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Password <span className="required">*</span></label>
              <input name="password" type="password" className={`form-input ${errors.password ? 'form-input--error' : ''}`}
                placeholder="Min 6 characters" value={form.password} onChange={handleChange} />
              {errors.password && <span className="form-error">{errors.password}</span>}
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn--primary" disabled={submitting}>
              {submitting ? <span className="btn-spinner" /> : '💾 Save Employee'}
            </button>
          </div>
        </form>
      )}

      {employees.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state__icon">👨‍🔧</span>
          <p>No employees yet. Add one above.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp, idx) => (
                <tr key={emp.id}>
                  <td className="td--num">{idx + 1}</td>
                  <td><span className="td-name">{emp.name}</span></td>
                  <td><span className="td-email">{emp.email}</span></td>
                  <td><span className="badge badge--employee">Employee</span></td>
                  <td>
                    <button className="btn btn--danger btn--xs" onClick={() => handleDelete(emp)}>
                      🗑️ Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default EmployeeManager;
