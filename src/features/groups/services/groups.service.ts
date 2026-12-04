import { api } from '@/infrastructure/api';

import type { Group, GroupPayload, UpdateGroupPayload } from '../types';

export const groupsService = {
  async list(): Promise<Group[]> {
    const { data } = await api.get<Group[]>('/grupos');

    return data;
  },

  async getById(id: string): Promise<Group> {
    const { data } = await api.get<Group>(`/grupos/${id}`);

    return data;
  },

  async create(payload: GroupPayload): Promise<Group> {
    const { data } = await api.post<Group>('/grupos', payload);

    return data;
  },

  async update(id: string, payload: UpdateGroupPayload): Promise<Group> {
    const { data } = await api.patch<Group>(`/grupos/${id}`, payload);

    return data;
  },

  async remove(id: string): Promise<void> {
    await api.delete(`/grupos/${id}`);
  },
};
