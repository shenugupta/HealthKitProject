
import { create } from 'zustand';

import { authService } from '../services/authService';
import { secureStorage } from '@/services/storage/secureStorage';

import type {
  AuthStatus,
  AuthUser,
  LoginCredentials,
} from '../types/auth.types';

interface AuthState {
  user: AuthUser | null;
  status: AuthStatus;
  isLoading: boolean;
  error: string | null;

  initializeAuth: () => Promise<void>;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  status: 'checking',
  isLoading: false,
  error: null,

  initializeAuth: async () => {
    try {
      const token = await secureStorage.getAccessToken();

      if (!token) {
        set({
          user: null,
          status: 'unauthenticated',
        });
        return;
      }

      const user = await authService.getCurrentUser(token);

      set({
        user,
        status: 'authenticated',
      });
    } catch {
      await secureStorage.clearAccessToken();

      set({
        user: null,
        status: 'unauthenticated',
      });
    }
  },

  login: async (credentials) => {
    set({
      isLoading: true,
      error: null,
    });

    try {
      const session = await authService.login(credentials);

      await secureStorage.saveAccessToken(session.accessToken);

      set({
        user: session.user,
        status: 'authenticated',
        isLoading: false,
        error: null,
      });
    } catch (error) {
      set({
        isLoading: false,
        error:
          error instanceof Error
            ? error.message
            : 'Unable to login. Please try again.',
      });
    }
  },

  logout: async () => {
    await secureStorage.clearAccessToken();

    set({
      user: null,
      status: 'unauthenticated',
      isLoading: false,
      error: null,
    });
  },

  clearError: () => set({ error: null }),
}));
