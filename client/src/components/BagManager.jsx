import React, { useState, useEffect, useContext } from 'react';
import { getBags, addBag, deleteBag, getCustomers } from '../utils/storage';
import { validateBagForm } from '../utils/validation';
import { ToastContext } from '../App';

function BagManager() {
  const [bags, setBags] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ bagNumber: '', customerId: '' });
  const [errors, setErrors] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [filterType, setFilterType] = useState('All');
  const showToast = useContext(ToastContext);

  const loadData = () => {
    setBags(getBags());
    setCustomers(getCustomers());
  };
  useEffect(() => { loadData(); }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { valid, errors: vErrors } = validateBagForm(form);
    if (!valid) { setErrors(vErrors); return; }

    const existing = bags.find(
      (b) => b.bagNumber.toLowerCase() === form.bagNumber.toLowerCase()
    );
    if (existing) {
      setErrors({ bagNumber: 'Bag number already exists' });
      return;
    }

    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 300));
    
    addBag({
      bagNumber: form.bagNumber.toUpperCase(),
      customerId: form.customerId || null,
      isAssigned: !!form.customerId // Set assigned if customer is selected
    });
    
    setSubmitting(false);
    showToast(`Bag "${form.bagNumber.toUpperCase()}" added!`, 'success');
    setForm({ bagNumber: '', customerId: '' });
    setErrors({});
    setShowForm(false);
    loadData();
  };

  const handleDelete = (bag) => {
    if (bag.isAssigned) {
      showToast('Cannot delete an assigned bag. Update or delete the record first.', 'error');
      return;
    }
    if (!window.confirm(`Delete bag "${bag.bagNumber}"?`)) return;
    deleteBag(bag.id);
    showToast(`Bag "${bag.bagNumber}" deleted.`, 'success');
    loadData();
  };

  const filtered = bags.filter((b) => {
    if (filterType === 'Available') return !b.isAssigned;
    if (filterType === 'Assigned') return b.isAssigned;
    return true;
  });

  const availableCount = bags.filter((b) => !b.isAssigned).length;
  const assignedCount = bags.filter((b) => b.isAssigned).length;

  return (
    <div className="card">
      <div className="card__header">
        <div>
          <h2 className="card__title">🏷️ Bag Management</h2>
          <div className="bag-stats">
            <span className="bag-stat bag-stat--total">{bags.length} Total</span>
            <span className="bag-stat bag-stat--available">{availableCount} Available</span>
            <span className="bag-stat bag-stat--assigned">{assignedCount} Assigned</span>
          </div>
        </div>
        <button className="btn btn--primary btn--sm" onClick={() => setShowForm((v) => !v)}>
          {showForm ? '✕ Cancel' : '+ Add Bag'}
        </button>
      </div>

      {showForm && (
        <form className="inline-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Bag Number <span className="required">*</span></label>
              <input name="bagNumber" className={`form-input ${errors.bagNumber ? 'form-input--error' : ''}`}
                placeholder="e.g. BAG-010" value={form.bagNumber} onChange={handleChange} />
              {errors.bagNumber && <span className="form-error">{errors.bagNumber}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Assign to Customer (Optional)</label>
              <select name="customerId" className="form-input form-select" value={form.customerId} onChange={handleChange}>
                <option value="">— None —</option>
                {customers.map(c => (
                  <option key={c.id} value={c.id}>{c.name} ({c.regNumber})</option>
                ))}
              </select>
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn--primary" disabled={submitting}>
              {submitting ? <span className="btn-spinner" /> : '💾 Save Bag'}
            </button>
          </div>
        </form>
      )}

      {/* Filter */}
      <div className="table-toolbar">
        <div className="filter-pills">
          {['All', 'Available', 'Assigned'].map((f) => (
            <button
              key={f}
              className={`filter-pill ${filterType === f ? 'filter-pill--active' : ''}`}
              onClick={() => setFilterType(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state__icon">🏷️</span>
          <p>{bags.length === 0 ? 'No bags yet. Add one above.' : `No ${filterType.toLowerCase()} bags.`}</p>
        </div>
      ) : (
        <div className="bag-grid">
          {filtered.map((bag) => (
            <div key={bag.id} className={`bag-card ${bag.isAssigned ? 'bag-card--assigned' : 'bag-card--available'}`}>
              <div className="bag-card__number">#{bag.bagNumber}</div>
              <span className={`bag-card__status ${bag.isAssigned ? 'bag-card__status--assigned' : 'bag-card__status--available'}`}>
                {bag.isAssigned ? '📦 Assigned' : '✅ Available'}
              </span>
              <button
                className={`btn btn--xs ${bag.isAssigned ? 'btn--outline' : 'btn--danger'}`}
                onClick={() => handleDelete(bag)}
                title={bag.isAssigned ? 'Cannot delete assigned bag' : 'Delete bag'}
              >
                🗑️
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BagManager;
