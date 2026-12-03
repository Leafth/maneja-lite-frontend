import { api, ApiError } from '@/infrastructure/api';

import type {
  Occupation,
  OccupationDetails,
  OccupationPayload,
  OccupationWithGroup,
  OccupationWithLand,
} from '../types';

export const occupationsService = {
  async create(payload: OccupationPayload): Promise<Occupation> {
    const { data } = await api.post<Occupation>('/ocupacoes', payload);

    return data;
  },

  async getById(id: string): Promise<OccupationDetails> {
    const { data } = await api.get<OccupationDetails>(`/ocupacoes/${id}`);

    return data;
  },

  async currentByGroup(groupId: string): Promise<OccupationWithLand | null> {
    try {
      const { data } = await api.get<OccupationWithLand>(`/grupos/${groupId}/ocupacao/atual`);

      return data;
    } catch (error) {
      if (error instanceof ApiError && error.statusCode === 404) {
        return null;
      }

      throw error;
    }
  },

  async currentByLand(landId: string): Promise<OccupationWithGroup | null> {
    try {
      const { data } = await api.get<OccupationWithGroup>(`/terrenos/${landId}/ocupacao/atual`);

      return data;
    } catch (error) {
      if (error instanceof ApiError && error.statusCode === 404) {
        return null;
      }

      throw error;
    }
  },

  async historyByGroup(groupId: string): Promise<OccupationWithLand[]> {
    const { data } = await api.get<OccupationWithLand[]>(`/grupos/${groupId}/ocupacoes`);

    return data;
  },

  async historyByLand(landId: string): Promise<OccupationWithGroup[]> {
    const { data } = await api.get<OccupationWithGroup[]>(`/terrenos/${landId}/ocupacoes`);

    return data;
  },
};
