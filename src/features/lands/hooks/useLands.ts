import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { landsService } from '../services';
import type { LandPayload } from '../types';
import { useCallback } from 'react';
import { useFocusEffect } from 'expo-router';

export const landKeys = { all: ['lands'] as const };
export function useLands() {
  const query = useQuery({
    queryKey: landKeys.all,
    queryFn: landsService.list,
    refetchInterval: 60000,
  });
  const { refetch } = query;
  useFocusEffect(
    useCallback(() => {
      void refetch();
    }, [refetch]),
  );
  return query;
}

export function useLand(id: string) {
  const query = useQuery({
    queryKey: ['lands', id],
    queryFn: () => landsService.getById(id),
    enabled: !!id,
    refetchInterval: 60000,
  });
  const { refetch } = query;
  useFocusEffect(
    useCallback(() => {
      if (id) void refetch();
    }, [id, refetch]),
  );
  return query;
}

export function useUpdateLand(id: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (payload: LandPayload) => landsService.update(id, payload),
    onSuccess: async (land) => {
      client.setQueryData(['lands', id], land);
      await client.invalidateQueries({ queryKey: landKeys.all });
    },
  });
}

export function useDeleteLand(id: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: () => landsService.remove(id),
    onSuccess: async () => {
      client.removeQueries({ queryKey: ['lands', id] });
      await client.invalidateQueries({ queryKey: landKeys.all });
    },
  });
}
export function useCreateLand() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (payload: LandPayload) => landsService.create(payload),
    onSuccess: () => client.invalidateQueries({ queryKey: landKeys.all }),
  });
}
