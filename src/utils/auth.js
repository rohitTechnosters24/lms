import { handleAuthError, isAuthError } from './authErrorHandler';

/**
 * Clears all authentication-related data from localStorage and sessionStorage
 */
export const clearAuthData = () => {
  // Clear direct auth data
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  localStorage.removeItem('refreshToken');
  sessionStorage.removeItem('token');
  sessionStorage.removeItem('user');
  
  // Clear other app settings that might contain auth data
  try {
    const appSettings = localStorage.getItem('appSettings');
    if (appSettings) {
      const parsedSettings = JSON.parse(appSettings);
      // Remove auth-related fields but keep other preferences
      if (parsedSettings.token) delete parsedSettings.token;
      if (parsedSettings.auth) delete parsedSettings.auth;
      if (parsedSettings.user) delete parsedSettings.user;
      localStorage.setItem('appSettings', JSON.stringify(parsedSettings));
    }
  } catch (err) {
    console.error('Error cleaning app settings:', err);
  }
};

/**
 * Checks if the current session is valid
 * @returns {boolean} True if the session is valid
 */
export const isValidSession = () => {
  const token = localStorage.getItem('token');
  if (!token || token === 'undefined' || token === 'null') return false;
  
  try {
    // You could add additional token validation here
    // For example, if you're using JWT, you could check the expiration
    return true;
  } catch (error) {
    return false;
  }
};

export {
  handleAuthError,
  isAuthError
};

export default {
  clearAuthData,
  isValidSession,
  handleAuthError,
  isAuthError
};

