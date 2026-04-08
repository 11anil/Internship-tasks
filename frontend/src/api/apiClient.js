import axios from 'axios';

// Create a centralized axios instance
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true, // Required for HttpOnly cookies
  headers: {
    'Content-Type': 'application/json',
  },
});

// Optional: Add request/response interceptors here for global error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Standardize error responses
    const message = error.response?.data?.message || error.message || 'An unexpected error occurred';
    return Promise.reject(message);
  }
);

export default apiClient;
