import { ApiError } from '@/infrastructure/api';
import { queryClient } from '@/infrastructure/query';
import { secureStorage, STORAGE_KEYS } from '@/infrastructure/storage';

import { useAuthStore } from '../stores';
import type { AuthSession } from '../types/auth.types';

import { authService } from './auth.service';

let endingSession: Promise<void> | null = null;

export const sessionService = {
  async start(session: AuthSession): Promise<void> {
    if (endingSession) {
      await endingSession;
    }

    await queryClient.cancelQueries();
    queryClient.clear();

    await secureStorage.set(STORAGE_KEYS.ACCESS_TOKEN, session.accessToken);

    useAuthStore.getState().setUser(session.user);
  },

  async restore(): Promise<void> {
    const store = useAuthStore.getState();

    store.setInitializing();

    try {
      const token = await secureStorage.get(STORAGE_KEYS.ACCESS_TOKEN);

      if (!token) {
        store.clearSession();
        return;
      }

      const user = await authService.me();

      store.setUser(user);
    } catch (error) {
      if (error instanceof ApiError && error.statusCode === 401) {
        try {
          await sessionService.end();
        } catch {
          store.setSessionError();
        }

        return;
      }

      store.setSessionError();
    }
  },

  async end(): Promise<void> {
    if (endingSession) {
      return endingSession;
    }

    endingSession = (async () => {
      useAuthStore.getState().clearSession();

      try {
        await secureStorage.remove(STORAGE_KEYS.ACCESS_TOKEN);
      } catch (error) {
        useAuthStore.getState().setSessionError();
        throw error;
      } finally {
        await queryClient.cancelQueries();
        queryClient.clear();
      }
    })().finally(() => {
      endingSession = null;
    });

    return endingSession;
  },
};
