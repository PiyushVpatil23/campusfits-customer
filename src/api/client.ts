import axios, { AxiosError, InternalAxiosRequestConfig, AxiosResponse } from 'axios';

// Create a configured axios client instance
const metaEnv = (import.meta as any).env || {};

const apiClient = axios.create({
  baseURL: metaEnv.VITE_API_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request interceptor to dynamically inject authorization tokens
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const savedProfile = localStorage.getItem('student_profile');
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile);
        if (parsed?.token) {
          config.headers.Authorization = `Bearer ${parsed.token}`;
        }
      } catch {
        // Safe fallback if parsing fails
      }
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors globally
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    const status = error.response?.status;
    
    // Global handling of common status codes
    if (status === 401) {
      console.warn('Unauthorized access - potential token expiration');
      // Potential redirect or automatic logout trigger can go here
    } else if (status === 403) {
      console.error('Forbidden access - student permission required');
    } else if (status === 500) {
      console.error('Backend database exception error occurred');
    }

    return Promise.reject(error);
  }
);

export default apiClient;
