import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

// For Android Emulator, use 10.0.2.2
// For iOS Simulator, use localhost
// For physical devices, use your computer's local IP address
const API_URL = 'http://10.0.2.2:5000/api'; 

const api = axios.create({
  baseURL: API_URL,
});

// Add a request interceptor to add the auth token to every request
api.interceptors.request.use(
  async (config) => {
    const token = await SecureStore.getItemAsync('userToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const getJobs = async () => {
  try {
    const response = await api.get('/jobs');
    return response.data;
  } catch (error) {
    console.error('Error fetching jobs:', error);
    throw error;
  }
};

export const getJobById = async (id: string) => {
  try {
    const response = await api.get(`/jobs/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching job ${id}:`, error);
    throw error;
  }
};

// Auth Actions
export const login = async (userData: any) => {
  const response = await api.post('/auth/login', userData);
  if (response.data.token) {
    await SecureStore.setItemAsync('userToken', response.data.token);
    await SecureStore.setItemAsync('userData', JSON.stringify(response.data));
  }
  return response.data;
};

export const register = async (userData: any) => {
  const response = await api.post('/auth/register', userData);
  if (response.data.token) {
    await SecureStore.setItemAsync('userToken', response.data.token);
    await SecureStore.setItemAsync('userData', JSON.stringify(response.data));
  }
  return response.data;
};

export const logout = async () => {
  await SecureStore.deleteItemAsync('userToken');
  await SecureStore.deleteItemAsync('userData');
};

// User Actions
export const getProfile = async () => {
  const response = await api.get('/users/profile');
  return response.data;
};

export const updateProfile = async (profileData: any) => {
  const response = await api.put('/users/profile', profileData);
  return response.data;
};

export const getSavedJobs = async () => {
  const response = await api.get('/users/saved');
  return response.data;
};

export const saveJob = async (id: string) => {
  const response = await api.post(`/users/save/${id}`);
  return response.data;
};

export const unsaveJob = async (id: string) => {
  const response = await api.delete(`/users/save/${id}`);
  return response.data;
};

export const applyToJob = async (id: string) => {
  const response = await api.post(`/users/apply/${id}`);
  return response.data;
};

// Notification Actions
export const getNotifications = async () => {
  const response = await api.get('/notifications');
  return response.data;
};

export const markAsRead = async (id: string) => {
  const response = await api.put(`/notifications/${id}/read`);
  return response.data;
};

export const markAllAsRead = async () => {
  const response = await api.put('/notifications/read-all');
  return response.data;
};

export default api;
