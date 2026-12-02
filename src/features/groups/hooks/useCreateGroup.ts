import { useMutation, useQueryClient } from '@tanstack/react-query';

import { groupsService } from '../services';
import type { GroupPayload } from '../types';
import { groupKeys } from './groupKeys';

export function useCreateGroup() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: GroupPayload) => groupsService.create(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: groupKeys.all }),
  });
}
