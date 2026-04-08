import apiClient from './apiClient';

/**
 * Authentication API Service
 * Centralizes all user-related requests
 */
const authApi = {
  /**
   * Register a new user
   * @param {Object} userData { name, email, password }
   */
  signup: async (userData) => {
    const response = await apiClient.post('/users/signup', userData);
    return response.data;
  },

  /**
   * Log into an existing account
   * @param {Object} credentials { email, password }
   */
  login: async (credentials) => {
    const response = await apiClient.post('/users/login', credentials);
    return response.data;
  },

  /**
   * Log out and clear session cookies
   */
  logout: async () => {
    const response = await apiClient.post('/users/logout');
    return response.data;
  },

  /**
   * Get current authenticated user session
   */
  getMe: async () => {
    const response = await apiClient.get('/users/me');
    return response.data;
  },

  /**
   * Update user profile information
   * @param {Object} profileData { name, email, password }
   */
  updateProfile: async (profileData) => {
    const response = await apiClient.put('/users/profile', profileData);
    return response.data;
  }
};

export default authApi;
