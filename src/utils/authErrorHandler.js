import { toast } from 'react-toastify';
import { store } from '../store';
import { clearAuth } from '../store/slices/authSlice';

/**
 * Handles authentication errors consistently throughout the application
 * Clears localStorage, shows a toast message, and redirects to login page
 * 
 * @param {Object} error - The error object (optional)
 * @param {string} message - Custom error message (optional)
 */
export const handleAuthError = (error = null, message = null) => {
  // Clear all authentication data from localStorage
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  localStorage.removeItem('refreshToken');
  
  // Clear all other saved settings that might cause issues
  try {
    // Keep language preference but clear authentication-related data
    const appSettings = localStorage.getItem('appSettings');
    if (appSettings) {
      const parsedSettings = JSON.parse(appSettings);
      if (parsedSettings.token) delete parsedSettings.token;
      if (parsedSettings.auth) delete parsedSettings.auth;
      if (parsedSettings.user) delete parsedSettings.user;
      localStorage.setItem('appSettings', JSON.stringify(parsedSettings));
    }
  } catch (err) {
    console.error('Error cleaning app settings:', err);
  }
  
  // Dispatch clearAuth action to update Redux state
  store.dispatch(clearAuth());
  
  // Display error message
  const errorMessage = message || 
    (error?.response?.data?.message) || 
    'Your session has expired. Please log in again.';
  
  toast.error(errorMessage);
  
  // Redirect to login page
  // Use timeout to ensure toast is visible and Redux state is updated
  setTimeout(() => {
    window.location.href = '/login';
  }, 100);
};

/**
 * Check if an error is an authentication error (401 Unauthorized)
 * 
 * @param {Object} error - The error object from API
 * @returns {boolean} - True if it's an auth error
 */
export const isAuthError = (error) => {
  return (
    error?.response?.status === 401 ||
    error?.status === 401 ||
    error?.message?.includes('401') ||
    error?.message?.includes('unauthorized') ||
    error?.message?.includes('Unauthorized')
  );
};

export default {
  handleAuthError,
  isAuthError
};

