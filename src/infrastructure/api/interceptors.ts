import { isAxiosError } from 'axios';
import type { AxiosInstance } from 'axios';

import { secureStorage, STORAGE_KEYS } from '@/infrastructure/storage';

import { normalizeApiError } from './api-error';
import { notifySessionExpired } from './session-expired';

const PUBLIC_ENDPOINTS = ['/auth/login', '/auth/register'];

export function setupInterceptors(client: AxiosInstance): void {
  client.interceptors.request.use(
    async (config) => {
      if (PUBLIC_ENDPOINTS.includes(config.url ?? '')) {
        return config;
      }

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

    async (error: unknown) => {
      if (
        isAxiosError(error) &&
        error.response?.status === 401 &&
        !PUBLIC_ENDPOINTS.includes(error.config?.url ?? '')
      ) {
        try {
          const token = await secureStorage.get(STORAGE_KEYS.ACCESS_TOKEN);

          const authorization = error.config?.headers.get('Authorization');

          if (token && authorization === `Bearer ${token}`) {
            await notifySessionExpired();
          }
        } catch {
          // Preserva o erro original da requisição.
        }
      }

      return Promise.reject(normalizeApiError(error));
    },
  );
}
