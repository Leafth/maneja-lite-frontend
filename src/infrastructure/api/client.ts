import { create } from 'axios';

import { API_URL } from './config';
import { setupInterceptors } from './interceptors';

export const api = create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

setupInterceptors(api);
