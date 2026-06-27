import apiClient from './client';
import type { PaymentHistoryResult } from '../types';

export const paymentsAPI = {
    getHistory: async () => {
        const response = await apiClient.get<PaymentHistoryResult[]>('/payments/history');
        return response.data;
    },

    getByReference: async (reference: string) => {
        const response = await apiClient.get('/payments/reference/' + reference);
        return response.data;
    },
};