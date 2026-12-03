import { useMutation, useQueryClient } from '@tanstack/react-query';

import { occupationsService } from '../services';
import type { OccupationPayload } from '../types';

import { occupationKeys } from './occupationKeys';

export function useCreateOccupation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: OccupationPayload) => occupationsService.create(payload),

    retry: false,

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: occupationKeys.all,
        }),

        queryClient.invalidateQueries({
          queryKey: ['groups'],
        }),

        queryClient.invalidateQueries({
          queryKey: ['lands'],
        }),
      ]);
    },
  });
}
