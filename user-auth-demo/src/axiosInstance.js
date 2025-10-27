// src/axiosInstance.js
import axios from 'axios';
import { useAuth } from './AuthContext';

const api = axios.create({
  baseURL: 'http://localhost:5000',
  withCredentials: true,
});
api.interceptors.request.use(config => {
  const accessToken = useAuth().accessToken;
  if (accessToken) config.headers['Authorization'] = `Bearer ${accessToken}`;
  return config;
});
export default api;
