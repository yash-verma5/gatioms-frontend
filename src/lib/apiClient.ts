import axios from 'axios';

// The base URL can be defined in .env.local, e.g. NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api
const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080/api';

export const apiClient = axios.create({
  baseURL,
  withCredentials: true, // Ensures cookies (like JSESSIONID or JWT) are sent with every request
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercept 401 Unauthorized responses to force a logout
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // If we get a 401, redirect the user to login.
      // In a real app, you might also want to clear any client-side stores here.
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);
