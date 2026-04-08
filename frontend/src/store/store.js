import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';

// Create and export the Redux store
export const store = configureStore({
  reducer: {
    auth: authReducer,
    // Add other reducers here as needed
  },
});

export default store;
