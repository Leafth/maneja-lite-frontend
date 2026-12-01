import type { AxiosInstance } from 'axios';

import { secureStorage, STORAGE_KEYS } from '@/infrastructure/storage';

import { normalizeApiError } from './api-error';

export function setupInterceptors(client: AxiosInstance): void {
  client.interceptors.request.use(
    async (config) => {
      const token = await secureStorage.get(STORAGE_KEYS.ACCESS_TOKEN);

      if (token) {
        config.headers.set('Authorization', `Bearer ${token}`);
      }

      return config;
    },
    (error: unknown) => Promise.reject(normalizeApiError(error)),
  );

  client.interceptors.response.use(
    (response) => response,
    (error: unknown) => Promise.reject(normalizeApiError(error)),
  );
}
