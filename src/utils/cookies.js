import Cookies from 'js-cookie';

export const cookieUtils = {
  // Authentication token
  setAuthToken: (token) => {
    try {
      Cookies.set('authToken', token, { expires: 7, secure: true, sameSite: 'strict' });
    } catch (error) {
      // Fallback to localStorage if cookies are blocked
      localStorage.setItem('authToken', token);
    }
  },

  getAuthToken: () => {
    try {
      return Cookies.get('authToken') || localStorage.getItem('authToken');
    } catch (error) {
      return localStorage.getItem('authToken');
    }
  },

  removeAuthToken: () => {
    try {
      Cookies.remove('authToken');
    } catch (error) {
      // Fallback to localStorage
    }
    localStorage.removeItem('authToken');
  },

  // User role
  setRole: (role) => {
    try {
      Cookies.set('role', role, { expires: 7, secure: true, sameSite: 'strict' });
    } catch (error) {
      localStorage.setItem('role', role);
    }
  },

  getRole: () => {
    try {
      return Cookies.get('role') || localStorage.getItem('role');
    } catch (error) {
      return localStorage.getItem('role');
    }
  },

  removeRole: () => {
    try {
      Cookies.remove('role');
    } catch (error) {
      // Fallback to localStorage
    }
    localStorage.removeItem('role');
  },

  // Theme preference
  setTheme: (theme) => {
    try {
      Cookies.set('theme', theme, { expires: 365, secure: true, sameSite: 'strict' });
    } catch (error) {
      localStorage.setItem('theme', theme);
    }
  },

  getTheme: () => {
    try {
      return Cookies.get('theme') || localStorage.getItem('theme') || 'light';
    } catch (error) {
      return localStorage.getItem('theme') || 'light';
    }
  },

  // Clear all auth data
  clearAuthData: () => {
    try {
      Cookies.remove('authToken');
      Cookies.remove('role');
    } catch (error) {
      // Fallback to localStorage
    }
    localStorage.removeItem('authToken');
    localStorage.removeItem('role');
  }
};