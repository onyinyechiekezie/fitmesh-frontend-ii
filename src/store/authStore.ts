import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {UserRole} from '../types';

interface AuthState {
    userId: string | null;
    email: string | null;
    token: string | null;
    roles: UserRole[];
    isAuthenticated: boolean;

    setAuth: (userId: string, email: string, token: string, roles: UserRole[]) => void;
    logout: () => void;
    isAdmin: () => boolean;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            userId: null,
            email: null,
            token: null,
            roles: [],
            isAuthenticated: false,

            setAuth: (userId, email, token, roles) => {
                localStorage.setItem('jwtToken', token);
                set({
                    userId,
                    email,
                    token,
                    roles,
                    isAuthenticated: true,
                });
            },

            logout: () => {
                localStorage.removeItem('jwtToken');
                set({
                    userId: null,
                    email: null,
                    token: null,
                    roles: [],
                    isAuthenticated: false,
                });
            },

            isAdmin: () => get().roles.includes('ADMIN'),
        }),
        {
            name: 'auth-store',
        }
    )
);