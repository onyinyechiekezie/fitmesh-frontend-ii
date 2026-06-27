import apiClient from './client';
import type { AuthenticationResult, UserProfileResult } from '../types';

export const authAPI = {
    register: async (
        email: string,
        phoneNumber: string,
        password: string,
        firstname: string,
        lastname: string
    ) => {
        const response = await apiClient.post<AuthenticationResult>('/auth/register', {
            email,
            phoneNumber,
            password,
            firstname,
            lastname,
        });
        return response.data;
    },

    login: async (email: string, password: string) => {
        const response = await apiClient.post<AuthenticationResult>('/auth/login', {
            email,
            password,
        });
        return response.data;
    },

    getProfile: async () => {
        const response = await apiClient.get<UserProfileResult>('/users/me');
        return response.data;
    },

    logout: () => {
        localStorage.removeItem('jwtToken');
    },
};