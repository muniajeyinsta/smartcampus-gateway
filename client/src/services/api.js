import axios from 'axios';
import { config } from '../utils/config.js';

const api = axios.create({ baseURL: config.apiUrl, withCredentials: true, timeout: 20000 });

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const message = err.response?.data?.message || 'Network error. Please try again.';
    return Promise.reject({ message, errors: err.response?.data?.errors, status: err.response?.status });
  }
);

export default api;
