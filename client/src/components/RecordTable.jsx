import React, { useState, useEffect, useContext } from 'react';
import {
  getRecords, updateRecord, deleteRecord, markEmailSent,
  getCustomerById, getBagById,
} from '../utils/storage';
import { ToastContext } from '../App';

const STATUS_OPTIONS = ['Added', 'Washed', 'Pressed', 'Completed'];

const STATUS_COLORS = {
  Added: 'status--pending',
  Washed: 'status--washing',
  Pressed: 'status--ready',
  Completed: 'status--completed',
};

function RecordTable({ isAdmin = false, refreshTrigger }) {
  const [records, setRecords] = useState([]);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [sortOrder, setSortOrder] = useState('desc');
  const [updatingId, setUpdatingId] = useState(null);
  const showToast = useContext(ToastContext);

  const loadRecords = () => {
    const raw = getRecords();
    // Enrich with customer + bag info
    const enriched = raw.map((r) => {
      const customer = getCustomerById(r.customerId);
      const bag = getBagById(r.bagId);
      return { ...r, customer, bag };
    });
    setRecords(enriched);
  };

  useEffect(() => {
    loadRecords();
  }, [refreshTrigger]);

  const handleStatusChange = async (record, newStatus) => {
    setUpdatingId(record.id);
    updateRecord(record.id, { status: newStatus });

    if (newStatus === 'Ready' && !record.emailSent && record.customer?.email) {
      showToast('Status updated. (Email functionality removed)', 'success');
      markEmailSent(record.id);
    } else {
      showToast('Status updated successfully.', 'success');
    }

    setUpdatingId(null);
    loadRecords();
  };

  const handleDelete = (record) => {
    if (!window.confirm(`Delete record for ${record.customer?.name || 'this customer'}? This will free the bag.`)) return;
    deleteRecord(record.id);
    showToast('Record deleted.', 'success');
    loadRecords();
  };

  // Filter + search + sort
  const filtered = records
    .filter((r) => filterStatus === 'All' || r.status === filterStatus)
    .filter((r) => {
      const q = search.toLowerCase();
      return (
        r.customer?.name?.toLowerCase().includes(q) ||
        r.customer?.regNumber?.toLowerCase().includes(q) ||
        r.bag?.bagNumber?.toLowerCase().includes(q) ||
        r.status?.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      const aDate = new Date(a.submissionDate);
      const bDate = new Date(b.submissionDate);
      return sortOrder === 'desc' ? bDate - aDate : aDate - bDate;
    });

  return (
    <div className="card">
      <div className="card__header">
        <h2 className="card__title">📋 Laundry Records</h2>
        <span className="badge badge--count">{filtered.length} records</span>
      </div>

      {/* Filters toolbar */}
      <div className="table-toolbar">
        <input
          type="text"
          className="form-input search-input"
          placeholder="🔍 Search by name, reg or bag..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="form-input form-select filter-select"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="All">All Statuses</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <button
          className="btn btn--outline btn--sm"
          onClick={() => setSortOrder((o) => (o === 'desc' ? 'asc' : 'desc'))}
          title="Toggle sort order"
        >
          {sortOrder === 'desc' ? '↓ Newest' : '↑ Oldest'}
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state__icon">🧺</span>
          <p>No laundry records found.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Customer</th>
                <th>Reg. No.</th>
                <th>Bag</th>
                <th>Date</th>
                <th>Status</th>
                {isAdmin && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map((r, idx) => (
                <tr key={r.id} className={r.status === 'Completed' ? 'row--ready' : ''}>
                  <td className="td--num">{idx + 1}</td>
                  <td>
                    <span className="td-name">{r.customer?.name || '—'}</span>
                    <br />
                    <span className="td-email">{r.customer?.email || ''}</span>
                  </td>
                  <td>
                    <span className="td-reg">{r.customer?.regNumber || '—'}</span>
                  </td>
                  <td>
                    <span className="bag-chip">#{r.bag?.bagNumber || r.bagId}</span>
                  </td>
                  <td>{r.submissionDate}</td>
                  <td>
                    {isAdmin ? (
                      <select
                        className={`status-select ${STATUS_COLORS[r.status]}`}
                        value={r.status}
                        onChange={(e) => handleStatusChange(r, e.target.value)}
                        disabled={updatingId === r.id}
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    ) : (
                      <span className={`status-badge ${STATUS_COLORS[r.status]}`}>
                        {r.status}
                      </span>
                    )}
                  </td>
                  {isAdmin && (
                    <td>
                      <button
                        className="btn btn--danger btn--xs"
                        onClick={() => handleDelete(r)}
                        title="Delete record"
                      >
                        🗑️
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default RecordTable;
