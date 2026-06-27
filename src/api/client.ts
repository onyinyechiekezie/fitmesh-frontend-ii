// import axios, { AxiosInstance } from 'axios';
//
// const API_BASE_URL = 'http://localhost:8080/api';
//
// export const apiClient: AxiosInstance = axios.create({
//     baseURL: API_BASE_URL,
//     headers: {
//         'Content-Type': 'application/json',
//     },
// });
//
// // Add JWT token to every request
// apiClient.interceptors.request.use((config) => {
//     const token = localStorage.getItem('jwtToken');
//     if (token) {
//         config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
// });
//
// // Handle errors globally
// apiClient.interceptors.response.use(
//     (response) => response,
//     (error) => {
//         if (error.response?.status === 401) {
//             // Unauthorized - clear token and redirect to login
//             localStorage.removeItem('jwtToken');
//             window.location.href = '/login';
//         }
//         return Promise.reject(error);
//     }
// );
//
// export default apiClient;

import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

export const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add JWT token to every request
apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('jwtToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Handle errors globally
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Unauthorized - clear token and redirect to login
            localStorage.removeItem('jwtToken');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default apiClient;