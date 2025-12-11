import axios from 'axios';
import { toast } from 'react-toastify';

const API_BASE_URL = 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('token');
      window.location.href = '/login';
    } else if (error.response?.status === 403) {
      toast.error('You do not have permission to perform this action');
    } else if (error.response?.data?.message) {
      toast.error(error.response.data.message);
    } else {
      toast.error('An error occurred. Please try again.');
    }
    return Promise.reject(error);
  }
);

// Bus API calls
export const busApi = {
  getAll: () => api.get('/api/buses'),
  getById: (id) => api.get(`/api/buses/${id}`),
  create: (busData) => api.post('/api/buses', busData),
  update: (id, busData) => api.put(`/api/buses/${id}`, busData),
  delete: (id) => api.delete(`/api/buses/${id}`),
};

// Route API calls
export const routeApi = {
  getAll: () => api.get('/api/routes'),
  getById: (id) => api.get(`/api/routes/${id}`),
  create: (routeData) => api.post('/api/routes', routeData),
  update: (id, routeData) => api.put(`/api/routes/${id}`, routeData),
  delete: (id) => api.delete(`/api/routes/${id}`),
};

// Schedule API calls
export const scheduleApi = {
  getAll: () => api.get('/api/schedules'),
  getById: (id) => api.get(`/api/schedules/${id}`),
  getSeatInfo: (id) => api.get(`/api/schedules/${id}/seats`),
  create: (scheduleData) => api.post('/api/schedules', scheduleData),
  update: (id, scheduleData) => api.put(`/api/schedules/${id}`, scheduleData),
  delete: (id) => api.delete(`/api/schedules/${id}`),
};

// Reservation API calls
export const reservationApi = {
  getAll: () => api.get('/api/reservations'),
  getByEmail: (email) => api.get(`/api/reservations/by-email?email=${email}`),
  book: (reservationData) => api.post('/api/reservations/book', reservationData),
  cancel: (id) => api.delete(`/api/reservations/${id}`),
};

// Auth API calls
export const authApi = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  whoami: () => api.get('/auth/whoami'),
};

export default api;