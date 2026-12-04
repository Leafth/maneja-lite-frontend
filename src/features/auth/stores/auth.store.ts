import { create } from 'zustand';

import type { User } from '../types/auth.types';

export type AuthStatus = 'initializing' | 'authenticated' | 'unauthenticated' | 'error';

interface AuthState {
  user: User | null;
  status: AuthStatus;

  setUser: (user: User) => void;
  clearSession: () => void;
  setInitializing: () => void;
  setSessionError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  status: 'initializing',

  setUser: (user) =>
    set({
      user,
      status: 'authenticated',
    }),

  clearSession: () =>
    set({
      user: null,
      status: 'unauthenticated',
    }),

  setInitializing: () =>
    set({
      user: null,
      status: 'initializing',
    }),

  setSessionError: () =>
    set({
      user: null,
      status: 'error',
    }),
}));
