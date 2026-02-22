// ============================================================
// validation.js — Input validation helpers for Washy
// ============================================================

export const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
};

export const validateRegNumber = (regNumber) => {
    // Alphanumeric, 3-20 chars
    const re = /^[a-zA-Z0-9-_/]{3,20}$/;
    return re.test(regNumber);
};

export const validateBagNumber = (bagNumber) => {
    // Non-empty, alphanumeric with dashes, up to 20 chars
    const re = /^[a-zA-Z0-9-_]{1,20}$/;
    return re.test(bagNumber);
};

export const validateNotFutureDate = (dateStr) => {
    if (!dateStr) return false;
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    const inputDate = new Date(dateStr);
    return inputDate <= today;
};

export const validatePassword = (password) => password && password.length >= 6;

export const validateName = (name) => name && name.trim().length >= 2;

// Returns object { valid: bool, errors: {} }
export const validateLaundryForm = ({
    customerId,
    bagId,
    submissionDate,
}) => {
    const errors = {};
    if (!customerId) errors.customerId = 'Please select a customer';
    if (!bagId) errors.bagId = 'Please select a laundry bag';
    if (!submissionDate) {
        errors.submissionDate = 'Submission date is required';
    } else if (!validateNotFutureDate(submissionDate)) {
        errors.submissionDate = 'Date cannot be in the future';
    }
    return { valid: Object.keys(errors).length === 0, errors };
};

export const validateCustomerForm = ({ name, regNumber, email }) => {
    const errors = {};
    if (!validateName(name)) errors.name = 'Name must be at least 2 characters';
    if (!regNumber || !validateRegNumber(regNumber))
        errors.regNumber = 'Registration number must be 3–20 alphanumeric characters';
    if (!email || !validateEmail(email)) errors.email = 'Enter a valid email address';
    return { valid: Object.keys(errors).length === 0, errors };
};

export const validateEmployeeForm = ({ name, email, password }) => {
    const errors = {};
    if (!validateName(name)) errors.name = 'Name must be at least 2 characters';
    if (!email || !validateEmail(email)) errors.email = 'Enter a valid email address';
    if (!validatePassword(password)) errors.password = 'Password must be at least 6 characters';
    return { valid: Object.keys(errors).length === 0, errors };
};

export const validateBagForm = ({ bagNumber }) => {
    const errors = {};
    if (!bagNumber || !validateBagNumber(bagNumber))
        errors.bagNumber = 'Bag number must be 1–20 alphanumeric characters (-, _ allowed)';
    return { valid: Object.keys(errors).length === 0, errors };
};
