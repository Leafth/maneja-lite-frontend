import { api } from '@/infrastructure/api';

import type { Summary } from '../types';

export const summaryService = {
  async get(): Promise<Summary> {
    const { data } = await api.get<Summary>('/resumo');

    return data;
  },
};
