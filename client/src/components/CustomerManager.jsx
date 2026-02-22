import React, { useState, useEffect, useContext } from 'react';
import { getCustomers, addCustomer, deleteCustomer } from '../utils/storage';
import { validateCustomerForm } from '../utils/validation';
import { ToastContext } from '../App';

function CustomerManager() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ name: '', regNumber: '', email: '' });
  const [errors, setErrors] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [search, setSearch] = useState('');
  const showToast = useContext(ToastContext);

  const loadCustomers = () => setCustomers(getCustomers());

  useEffect(() => { loadCustomers(); }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { valid, errors: vErrors } = validateCustomerForm(form);
    if (!valid) { setErrors(vErrors); return; }

    // Check duplicate registration number
    const existing = customers.find(
      (c) => c.regNumber.toLowerCase() === form.regNumber.toLowerCase()
    );
    if (existing) {
      setErrors((prev) => ({ ...prev, regNumber: 'Registration number already exists' }));
      return;
    }

    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 300));
    addCustomer(form);
    setSubmitting(false);
    showToast(`Customer "${form.name}" added!`, 'success');
    setForm({ name: '', regNumber: '', email: '' });
    setErrors({});
    setShowForm(false);
    loadCustomers();
  };

  const handleDelete = (customer) => {
    if (!window.confirm(`Delete customer "${customer.name}"? Their laundry records will still exist.`)) return;
    deleteCustomer(customer.id);
    showToast(`Customer "${customer.name}" deleted.`, 'success');
    loadCustomers();
  };

  const filtered = customers.filter((c) => {
    const q = search.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.regNumber.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q)
    );
  });

  return (
    <div className="card">
      <div className="card__header">
        <div>
          <h2 className="card__title">🧑‍💼 Customer Management</h2>
          <p className="card__subtitle">{customers.length} customer{customers.length !== 1 ? 's' : ''} registered</p>
        </div>
        <button className="btn btn--primary btn--sm" onClick={() => setShowForm((v) => !v)}>
          {showForm ? '✕ Cancel' : '+ Add Customer'}
        </button>
      </div>

      {showForm && (
        <form className="inline-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Full Name <span className="required">*</span></label>
              <input name="name" className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                placeholder="John Doe" value={form.name} onChange={handleChange} />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Registration No. <span className="required">*</span></label>
              <input name="regNumber" className={`form-input ${errors.regNumber ? 'form-input--error' : ''}`}
                placeholder="STU2024001" value={form.regNumber} onChange={handleChange} />
              {errors.regNumber && <span className="form-error">{errors.regNumber}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Email <span className="required">*</span></label>
              <input name="email" type="email" className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                placeholder="john@university.edu" value={form.email} onChange={handleChange} />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn--primary" disabled={submitting}>
              {submitting ? <span className="btn-spinner" /> : '💾 Save Customer'}
            </button>
          </div>
        </form>
      )}

      {/* Search */}
      {customers.length > 0 && (
        <div className="table-toolbar">
          <input type="text" className="form-input search-input" placeholder="🔍 Search customers..."
            value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state__icon">🧑‍💼</span>
          <p>{customers.length === 0 ? 'No customers yet. Add one above.' : 'No customers match your search.'}</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Reg. No.</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, idx) => (
                <tr key={c.id}>
                  <td className="td--num">{idx + 1}</td>
                  <td><span className="td-name">{c.name}</span></td>
                  <td><span className="td-reg">{c.regNumber}</span></td>
                  <td><span className="td-email">{c.email}</span></td>
                  <td>
                    <button className="btn btn--danger btn--xs" onClick={() => handleDelete(c)}>
                      🗑️ Delete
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

export default CustomerManager;
