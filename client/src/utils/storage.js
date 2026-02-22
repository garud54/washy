// ============================================================
// storage.js — Local Storage helpers for Washy
// ============================================================
import { v4 as uuidv4 } from 'uuid';

const KEYS = {
    USERS: 'washy_users',
    CUSTOMERS: 'washy_customers',
    BAGS: 'washy_bags',
    RECORDS: 'washy_records',
    CURRENT_USER: 'washy_current_user',
};

// ─── Generic ────────────────────────────────────────────────
const get = (key) => {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : [];
    } catch {
        return [];
    }
};

const set = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
};

// ─── Seed Default Data ───────────────────────────────────────
export const seedDefaultData = () => {
    // Seed default data removed as per request
};

// ─── Users ───────────────────────────────────────────────────
export const getUsers = () => get(KEYS.USERS);

export const addUser = (userData) => {
    const users = getUsers();
    const newUser = { id: uuidv4(), ...userData };
    set(KEYS.USERS, [...users, newUser]);
    return newUser;
};

export const deleteUser = (id) => {
    const users = getUsers().filter((u) => u.id !== id);
    set(KEYS.USERS, users);
};

export const getUserByEmail = (email) =>
    getUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());

// ─── Current User (Session) ──────────────────────────────────
export const setCurrentUser = (user) => {
    localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user));
};

export const getCurrentUser = () => {
    try {
        const data = localStorage.getItem(KEYS.CURRENT_USER);
        return data ? JSON.parse(data) : null;
    } catch {
        return null;
    }
};

export const clearCurrentUser = () => {
    localStorage.removeItem(KEYS.CURRENT_USER);
};

// ─── Customers ───────────────────────────────────────────────
export const getCustomers = () => get(KEYS.CUSTOMERS);

export const addCustomer = (customerData) => {
    const customers = getCustomers();
    const newCustomer = { id: uuidv4(), ...customerData };
    set(KEYS.CUSTOMERS, [...customers, newCustomer]);
    return newCustomer;
};

export const deleteCustomer = (id) => {
    const customers = getCustomers().filter((c) => c.id !== id);
    set(KEYS.CUSTOMERS, customers);
};

export const getCustomerById = (id) => getCustomers().find((c) => c.id === id);

// ─── Bags ─────────────────────────────────────────────────────
export const getBags = () => get(KEYS.BAGS);

export const addBag = (bagData) => {
    const bags = getBags();
    const newBag = { id: uuidv4(), isAssigned: false, ...bagData };
    set(KEYS.BAGS, [...bags, newBag]);
    return newBag;
};

export const deleteBag = (id) => {
    const bags = getBags().filter((b) => b.id !== id);
    set(KEYS.BAGS, bags);
};

export const setBagAssigned = (bagId, isAssigned) => {
    const bags = getBags().map((b) =>
        b.id === bagId ? { ...b, isAssigned } : b
    );
    set(KEYS.BAGS, bags);
};

export const getAvailableBags = () => getBags().filter((b) => !b.isAssigned);

export const getBagById = (id) => getBags().find((b) => b.id === id);

// ─── Laundry Records ─────────────────────────────────────────
export const getRecords = () => get(KEYS.RECORDS);

export const addRecord = (recordData) => {
    const records = getRecords();
    const newRecord = {
        id: uuidv4(),
        status: 'Added',
        emailSent: false,
        createdAt: new Date().toISOString(),
        ...recordData,
    };
    set(KEYS.RECORDS, [...records, newRecord]);
    // Mark bag as assigned
    // We don't necessarily mark it assigned here if it's already assigned permanently in Bag Manager
    // But for safety, let's leave it or remove if it conflicts.
    // Actually, `isAssigned` on Bag might mean "Has an active record" or "Belongs to a customer".
    // The user wants "Assign in Bag Manager". So `isAssigned` means "Belongs to a customer".
    // So `addRecord` shouldn't mess with `isAssigned` if it's about ownership.
    // However, if `isAssigned` tracks "In Use", then it matters.
    // Let's assume `isAssigned` tracks "Has a customer".
    // So we don't change `isAssigned` here.
    return newRecord;
};

export const updateRecord = (id, updates) => {
    const records = getRecords().map((r) =>
        r.id === id ? { ...r, ...updates, updatedAt: new Date().toISOString() } : r
    );
    set(KEYS.RECORDS, records);
    return records.find((r) => r.id === id);
};

export const deleteRecord = (id) => {
    const record = getRecords().find((r) => r.id === id);
    if (record) {
        // Free the bag when record is deleted
        setBagAssigned(record.bagId, false);
    }
    const records = getRecords().filter((r) => r.id !== id);
    set(KEYS.RECORDS, records);
};

export const getRecordById = (id) => getRecords().find((r) => r.id === id);

// Mark email as sent to prevent duplicates
export const markEmailSent = (recordId) => {
    updateRecord(recordId, { emailSent: true });
};
