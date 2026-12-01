import { create } from 'axios';

import { API_URL } from './config';

export const api = create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});
