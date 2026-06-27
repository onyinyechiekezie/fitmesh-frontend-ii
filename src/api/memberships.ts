import apiClient from './client';
import type { SubscriptionResult, MembershipResult } from '../types';

export const membershipsAPI = {
    subscribe: async (planId: string) => {
        const response = await apiClient.post<SubscriptionResult>('/memberships/subscribe', {
            planId,
        });
        return response.data;
    },

    getCurrentMembership: async () => {
        const response = await apiClient.get<MembershipResult>('/memberships/me');
        return response.data;
    },

    cancel: async () => {
        await apiClient.post('/memberships/cancel');
    },

    pause: async () => {
        await apiClient.post('/memberships/pause');
    },

    resume: async () => {
        await apiClient.post('/memberships/resume');
    },

    renew: async (membershipId: string) => {
        const response = await apiClient.post('/memberships/renew', {
            membershipId,
        });
        return response.data;
    },
};