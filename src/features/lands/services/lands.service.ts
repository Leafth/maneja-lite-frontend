import { api, ApiError } from '@/infrastructure/api';
import type { Land, LandPayload, LandOccupation } from '../types';

export const landsService = {
  async getById(id: string): Promise<Land> {
    return (await api.get<Land>(`/terrenos/${id}`)).data;
  },
  async update(id: string, payload: LandPayload): Promise<Land> {
    return (await api.patch<Land>(`/terrenos/${id}`, payload)).data;
  },
  async remove(id: string): Promise<void> {
    await api.delete(`/terrenos/${id}`);
  },
  async list(): Promise<Land[]> {
    return (await api.get<Land[]>('/terrenos')).data;
  },
  async create(payload: LandPayload): Promise<Land> {
    return (await api.post<Land>('/terrenos', payload)).data;
  },
  async currentOccupation(id: string): Promise<LandOccupation | null> {
    try {
      return (await api.get<LandOccupation>(`/terrenos/${id}/ocupacao/atual`)).data;
    } catch (error) {
      if (error instanceof ApiError && error.statusCode === 404) return null;
      throw error;
    }
  },
};
