import axios from 'axios';

const api = axios.create({
baseURL: '/', // change this to your API base
timeout: 5000
});

// Mock interceptor - for dev only. It intercepts GET /count and returns a fake number.
api.interceptors.request.use((config) => {
// You can add auth headers here
return config;
});

// Very small mock for demonstration (dev only):
api.interceptors.response.use((response) => response, (error) => Promise.reject(error));

// Simple mocked GET utility for demo without a backend
api.get = async (url) => {
if (url === '/count') {
return new Promise((resolve) => setTimeout(() => resolve({ data: { count: Math.floor(Math.random() * 100) } }), 700));
}
// fallback to axios original if needed
return axios.get(url);
};

export default api;