import React, { useState, useEffect, useContext } from 'react';
import { getCustomers, getAvailableBags, addRecord, getBagById } from '../utils/storage';
import { validateLaundryForm } from '../utils/validation';
import { ToastContext } from '../App';

function LaundryForm({ onSuccess }) {
  const [customers, setCustomers] = useState([]);
  const [availableBags, setAvailableBags] = useState([]);
  const [form, setForm] = useState({
    customerId: '',
    bagId: '',
    submissionDate: new Date().toISOString().split('T')[0],
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const showToast = useContext(ToastContext);

  const loadData = () => {
    setCustomers(getCustomers());
    setAvailableBags(getAvailableBags());
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { valid, errors: validationErrors } = validateLaundryForm(form);
    if (!valid) {
      setErrors(validationErrors);
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 300));
    addRecord(form);
    setSubmitting(false);
    showToast('Laundry entry added successfully!', 'success');
    setForm({
      customerId: '',
      bagId: '',
      submissionDate: new Date().toISOString().split('T')[0],
    });
    setErrors({});
    loadData(); // Refresh available bags
    if (onSuccess) onSuccess();
  };

  const selectedBag = availableBags.find((b) => b.id === form.bagId);
  const selectedCustomer = customers.find((c) => c.id === form.customerId);

  return (
    <div className="card">
      <div className="card__header">
        <h2 className="card__title">➕ New Laundry Entry</h2>
        <p className="card__subtitle">Add a new laundry record for a customer</p>
      </div>
      <form className="laundry-form" onSubmit={handleSubmit}>
        <div className="form-row">
          {/* Customer */}
          <div className="form-group">
            <label className="form-label" htmlFor="lf-customer">
              Customer <span className="required">*</span>
            </label>
            <select
              id="lf-customer"
              name="customerId"
              className={`form-input form-select ${errors.customerId ? 'form-input--error' : ''}`}
              value={form.customerId}
              onChange={handleChange}
            >
              <option value="">— Select Customer —</option>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.regNumber})
                </option>
              ))}
            </select>
            {errors.customerId && <span className="form-error">{errors.customerId}</span>}
            {customers.length === 0 && (
              <span className="form-hint">No customers found. Add customers first.</span>
            )}
          </div>

          {/* Bag */}
          <div className="form-group">
            <label className="form-label" htmlFor="lf-bag">
              Laundry Bag <span className="required">*</span>
            </label>
            <select
              id="lf-bag"
              name="bagId"
              className={`form-input form-select ${errors.bagId ? 'form-input--error' : ''}`}
              value={form.bagId}
              onChange={handleChange}
            >
              <option value="">— Select Bag —</option>
              {availableBags.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.bagNumber}
                </option>
              ))}
            </select>
            {errors.bagId && <span className="form-error">{errors.bagId}</span>}
            {availableBags.length === 0 && (
              <span className="form-hint">No bags available. All bags are assigned.</span>
            )}
          </div>
        </div>

        <div className="form-row">
          {/* Date */}
          <div className="form-group">
            <label className="form-label" htmlFor="lf-date">
              Submission Date <span className="required">*</span>
            </label>
            <input
              id="lf-date"
              type="date"
              name="submissionDate"
              className={`form-input ${errors.submissionDate ? 'form-input--error' : ''}`}
              value={form.submissionDate}
              max={new Date().toISOString().split('T')[0]}
              onChange={handleChange}
            />
            {errors.submissionDate && <span className="form-error">{errors.submissionDate}</span>}
          </div>
        </div>

        {/* Preview summary */}
        {selectedCustomer && selectedBag && (
          <div className="entry-preview">
            <span>📋</span>
            <div>
              <strong>{selectedCustomer.name}</strong> &nbsp;·&nbsp;
              Bag <strong>#{selectedBag.bagNumber}</strong> &nbsp;·&nbsp;
              {form.submissionDate}
            </div>
          </div>
        )}

        <div className="form-actions">
          <button type="submit" className="btn btn--primary" disabled={submitting}>
            {submitting ? <span className="btn-spinner" /> : '💾 Add Entry'}
          </button>
          <button
            type="button"
            className="btn btn--outline"
            onClick={() => {
              setForm({ customerId: '', bagId: '', submissionDate: new Date().toISOString().split('T')[0] });
              setErrors({});
            }}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}

export default LaundryForm;
