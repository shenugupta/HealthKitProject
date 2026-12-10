
import axios from 'axios';
import { appConfig } from '@/config/appConfig';

export const apiClient = axios.create({
  baseURL: appConfig.apiUrl,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use(
  async (config) => {
    // Authentication token integration will be
    // implemented in Week 2.

    return config;
  }
);

apiClient.interceptors.response.use(
  (response) => response,

  async (error) => {
    // Centralized error handling.
    // Token refresh will be implemented in Week 2.

    return Promise.reject(error);
  }
);
