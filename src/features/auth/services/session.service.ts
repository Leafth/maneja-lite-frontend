import { queryClient } from '@/infrastructure/query';
import { secureStorage, STORAGE_KEYS } from '@/infrastructure/storage';

import { useAuthStore } from '../stores';
import type { AuthSession } from '../types/auth.types';

export const sessionService = {
  async start(session: AuthSession): Promise<void> {
    await queryClient.cancelQueries();
    queryClient.clear();

    await secureStorage.set(STORAGE_KEYS.ACCESS_TOKEN, session.accessToken);

    useAuthStore.getState().setUser(session.user);
  },
};
