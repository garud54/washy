import React, { useState, useContext } from 'react';
import { getBags, getCustomerById, getRecords, addRecord, updateRecord, getRecordById } from '../utils/storage';
import { ToastContext } from '../App';

function EntryManager() {
  const [searchQuery, setSearchQuery] = useState('');
  const [bagData, setBagData] = useState(null);
  const [activeRecord, setActiveRecord] = useState(null);
  const [customer, setCustomer] = useState(null);
  const showToast = useContext(ToastContext);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const bags = getBags();
    const bag = bags.find(b => b.bagNumber.toLowerCase() === searchQuery.trim().toLowerCase());

    if (!bag) {
      showToast('Bag not found!', 'error');
      setBagData(null);
      setActiveRecord(null);
      setCustomer(null);
      return;
    }

    setBagData(bag);

    if (bag.customerId) {
      setCustomer(getCustomerById(bag.customerId));
    } else {
      setCustomer(null);
    }

    // Find active record (latest one that is NOT Completed)
    const records = getRecords();
    const bagRecords = records.filter(r => r.bagId === bag.id);
    bagRecords.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    const latest = bagRecords[0];
    
    if (latest && latest.status !== 'Completed') {
      setActiveRecord(latest);
    } else {
      setActiveRecord(null);
    }
  };

  const handleAddEntry = () => {
    if (!bagData.customerId) {
      showToast('This bag is not assigned to any customer. Please assign it in Bag Manager.', 'error');
      return;
    }

    const newRecord = addRecord({
      customerId: bagData.customerId,
      bagId: bagData.id,
      submissionDate: new Date().toISOString().split('T')[0],
      status: 'Added'
    });
    
    setActiveRecord(newRecord);
    showToast('Entry Added!', 'success');
  };

  const handleStatusUpdate = (newStatus) => {
    if (!activeRecord) return;
    
    updateRecord(activeRecord.id, { status: newStatus });
    
    // Refresh local state
    const updated = getRecordById(activeRecord.id);
    setActiveRecord(updated);
    
    showToast(`Status updated to ${newStatus}`, 'success');
  };

  const renderAction = () => {
    if (!bagData) return null;

    if (!bagData.customerId) {
      return (
        <div className="alert alert--warning">
          <span>⚠️</span> This bag is not assigned to a customer. Go to Bag Manager to assign it.
        </div>
      );
    }

    if (!activeRecord) {
      return (
        <div className="entry-action-card">
          <p>Ready for new entry</p>
          <button className="btn btn--primary" onClick={handleAddEntry}>
            ➕ Add Entry
          </button>
        </div>
      );
    }

    const status = activeRecord.status;

    if (status === 'Added') {
      return (
        <div className="entry-action-card">
          <p>Current Status: <strong>Added</strong></p>
          <button className="btn btn--info" onClick={() => handleStatusUpdate('Washed')}>
            🫧 Wash Entry
          </button>
        </div>
      );
    }

    if (status === 'Washed') {
      return (
        <div className="entry-action-card">
          <p>Current Status: <strong>Washed</strong></p>
          <button className="btn btn--warning" onClick={() => handleStatusUpdate('Pressed')}>
            🔥 Press Entry
          </button>
        </div>
      );
    }

    if (status === 'Pressed') {
      return (
        <div className="entry-action-card">
          <p>Current Status: <strong>Pressed</strong></p>
          <button className="btn btn--success" onClick={() => handleStatusUpdate('Completed')}>
            ✅ Completed
          </button>
        </div>
      );
    }
    
    return null;
  };

  return (
    <div className="card">
      <div className="card__header">
        <h2 className="card__title">🧼 Laundry Entry Manager</h2>
      </div>
      
      <div className="entry-search">
        <form onSubmit={handleSearch} className="search-bar-lg">
          <input 
            type="text" 
            className="form-input" 
            placeholder="Bag Number (e.g. BAG-001)" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
          />
          <button type="submit" className="btn btn--primary">Search</button>
        </form>
      </div>

      {bagData && (
        <div className="bag-info-panel">
          <div className="bag-header">
            <h3 className="bag-title">#{bagData.bagNumber}</h3>
            <span className={`badge ${bagData.customerId ? 'badge--count' : 'badge--employee'}`}>
              {bagData.customerId ? 'Assigned' : 'Available'}
            </span>
          </div>

          {customer && (
            <div className="customer-info">
              <p className="customer-label">Customer</p>
              <p className="customer-name">{customer.name}</p>
              <p className="customer-reg">{customer.regNumber}</p>
            </div>
          )}

          <div className="entry-actions">
            {renderAction()}
          </div>
        </div>
      )}
    </div>
  );
}

export default EntryManager;
