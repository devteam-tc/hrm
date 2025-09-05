import { endpoints } from './endpoints';

// Mock authentication API - replace with real API calls
export const authApi = {
  login: async (credentials) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const { email, password } = credentials;
    
    // Mock validation
    if (!email || !password) {
      throw new Error('Email and password are required');
    }

    // Mock user data based on email
    let mockUser;
    let role;

    if (email.includes('admin')) {
      role = 'admin';
      mockUser = {
        id: 1,
        email: email,
        firstName: 'John',
        lastName: 'Admin',
        avatar: null,
        department: 'IT',
        position: 'System Administrator',
      };
    } else if (email.includes('hr')) {
      role = 'hr';
      mockUser = {
        id: 2,
        email: email,
        firstName: 'Jane',
        lastName: 'HR',
        avatar: null,
        department: 'Human Resources',
        position: 'HR Manager',
      };
    } else {
      role = 'user';
      mockUser = {
        id: 3,
        email: email,
        firstName: 'Bob',
        lastName: 'Employee',
        avatar: null,
        department: 'Engineering',
        position: 'Software Developer',
      };
    }

    return {
      token: `mock-jwt-token-${Date.now()}`,
      user: mockUser,
      role: role,
    };
  },

  logout: async () => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true };
  },

  getProfile: async () => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Return mock profile based on stored role
    const role = localStorage.getItem('role') || 'user';
    
    if (role === 'admin') {
      return {
        id: 1,
        email: 'admin@company.com',
        firstName: 'John',
        lastName: 'Admin',
        avatar: null,
        department: 'IT',
        position: 'System Administrator',
        phone: '(555) 123-4567',
        address: '123 Admin St, City, State 12345',
        startDate: '2020-01-15',
        employeeId: 'EMP001',
      };
    } else if (role === 'hr') {
      return {
        id: 2,
        email: 'hr@company.com',
        firstName: 'Jane',
        lastName: 'HR',
        avatar: null,
        department: 'Human Resources',
        position: 'HR Manager',
        phone: '(555) 234-5678',
        address: '456 HR Ave, City, State 12345',
        startDate: '2019-03-20',
        employeeId: 'EMP002',
      };
    } else {
      return {
        id: 3,
        email: 'user@company.com',
        firstName: 'Bob',
        lastName: 'Employee',
        avatar: null,
        department: 'Engineering',
        position: 'Software Developer',
        phone: '(555) 345-6789',
        address: '789 Dev Blvd, City, State 12345',
        startDate: '2021-06-10',
        employeeId: 'EMP003',
      };
    }
  },

  refreshToken: async () => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    return {
      token: `refreshed-jwt-token-${Date.now()}`,
    };
  },
};