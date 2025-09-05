import { createContext, useContext, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useLoginMutation, useGetCurrentUserQuery } from '../services/authApi';
import { loginSuccess, logout as logoutAction, clearError } from '../store/authSlice';

// Create the auth context
export const AuthContext = createContext(null);

// This is the main provider component that wraps the app
export const AuthProvider = ({ children }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, token, isAuthenticated, isLoading, error: authError } = useSelector((state) => state.auth);
  const [login, { isLoading: isLoginLoading, error: loginError }] = useLoginMutation();
  
  // Use the getCurrentUser query
  const { data: currentUser, isSuccess } = useGetCurrentUserQuery(undefined, {
    skip: !token, // Skip if no token
  });

  // Update user data when currentUser query succeeds
  useEffect(() => {
    if (isSuccess && currentUser) {
      dispatch(loginSuccess({ user: currentUser, token }));
    }
  }, [isSuccess, currentUser, token, dispatch]);

  // Handle successful login
  const handleLoginSuccess = (data) => {
    if (data.status === '200' && data.token) {
      // Save user data to Redux store
      dispatch(loginSuccess({
        user: data.user_data,
        token: data.token,
      }));
      
      // Save token to cookie
      const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
      const domain = isLocalhost ? '' : `domain=${window.location.hostname}`;
      const cookieOptions = `path=/; max-age=${60 * 60 * 24 * 7}; ${domain} ${!isLocalhost ? 'secure;' : ''} samesite=strict`;
      document.cookie = `token=${data.token}; ${cookieOptions}`;
      
      // Redirect to dashboard
      navigate('/dashboard');
      return true;
    }
    return false;
  };

  // Login function
  const loginUser = async (credentials) => {
    try {
      const response = await login(credentials).unwrap();
      return handleLoginSuccess(response);
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  // Logout function
  const logout = () => {
    // Clear token from cookie
    document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    
    // Dispatch logout action
    dispatch(logoutAction());
    
    // Redirect to login
    navigate('/login');
  };

  // Check if user has required role
  const hasRole = (requiredRole) => {
    if (!user?.role_name) return false;
    
    // Admin has access to everything
    if (user.role_name.toLowerCase() === 'admin') return true;
    
    // HR has access to user features
    if (user.role_name.toLowerCase() === 'hr' && requiredRole === 'user') return true;
    
    // Exact role match
    return user.role_name.toLowerCase() === requiredRole.toLowerCase();
  };

  // Clear error message
  const clearAuthError = () => {
    dispatch(clearError());
  };

  const value = {
    isAuthenticated,
    user,
    role: user?.role_name || '',
    isLoading: isLoading || isLoginLoading,
    login: loginUser,
    logout,
    hasRole,
    isLoginLoading,
    loginError: authError || loginError,
    clearAuthError
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook to use the auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default useAuth;