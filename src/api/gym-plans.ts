import apiClient from './client';
import type { GymPlanResult } from '../types';

export const gymPlansAPI = {
    getAllPlans: async () => {
        const response = await apiClient.get<GymPlanResult[]>('/gym-plans');
        return response.data;
    },
};