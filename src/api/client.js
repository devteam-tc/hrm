import { cookieUtils } from '../utils/cookies';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Request interceptor to add auth headers
const addAuthHeaders = (headers = {}) => {
  const token = cookieUtils.getAuthToken();
  
  return {
    'Content-Type': 'application/json',
    ...headers,
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

// Response interceptor to handle common errors
const handleResponse = async (response) => {
  if (!response.ok) {
    // Handle authentication errors
    if (response.status === 401) {
      cookieUtils.clearAuthData();
      window.location.href = '/login';
      throw new Error('Authentication required');
    }
    
    // Handle other errors
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
  }
  
  return response.json();
};

// Main API client
export const apiClient = {
  get: async (endpoint, options = {}) => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'GET',
      headers: addAuthHeaders(options.headers),
      ...options,
    });
    
    return handleResponse(response);
  },

  post: async (endpoint, data, options = {}) => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: addAuthHeaders(options.headers),
      body: JSON.stringify(data),
      ...options,
    });
    
    return handleResponse(response);
  },

  put: async (endpoint, data, options = {}) => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'PUT',
      headers: addAuthHeaders(options.headers),
      body: JSON.stringify(data),
      ...options,
    });
    
    return handleResponse(response);
  },

  patch: async (endpoint, data, options = {}) => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'PATCH',
      headers: addAuthHeaders(options.headers),
      body: JSON.stringify(data),
      ...options,
    });
    
    return handleResponse(response);
  },

  delete: async (endpoint, options = {}) => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'DELETE',
      headers: addAuthHeaders(options.headers),
      ...options,
    });
    
    return handleResponse(response);
  },
};