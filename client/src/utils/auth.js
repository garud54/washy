// ============================================================
// auth.js — Authentication helpers for Washy
// ============================================================
import { getUserByEmail, setCurrentUser, getCurrentUser, clearCurrentUser } from './storage';

export const login = (email, password) => {
    const user = getUserByEmail(email);
    if (!user) return { success: false, message: 'No account found with this email' };
    if (user.password !== password)
        return { success: false, message: 'Incorrect password' };

    // Store only non-sensitive fields in session
    const sessionUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
    };
    setCurrentUser(sessionUser);
    return { success: true, user: sessionUser };
};

export const logout = () => {
    clearCurrentUser();
};

export const getSession = () => getCurrentUser();

export const isAdmin = () => {
    const user = getCurrentUser();
    return user?.role === 'admin';
};

export const isEmployee = () => {
    const user = getCurrentUser();
    return user?.role === 'employee';
};

export const isAuthenticated = () => !!getCurrentUser();
