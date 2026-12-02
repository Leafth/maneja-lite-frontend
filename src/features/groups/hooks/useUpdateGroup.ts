import { useMutation, useQueryClient } from '@tanstack/react-query';

import { groupsService } from '../services';
import type { UpdateGroupPayload } from '../types';
import { groupKeys } from './groupKeys';

export function useUpdateGroup(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateGroupPayload) => groupsService.update(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: groupKeys.all }),
  });
}
