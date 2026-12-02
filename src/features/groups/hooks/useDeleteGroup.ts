import { useMutation, useQueryClient } from '@tanstack/react-query';

import { groupsService } from '../services';
import { groupKeys } from './groupKeys';

export function useDeleteGroup() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => groupsService.remove(id),
    onSuccess: (_data, id) => {
      queryClient.removeQueries({ queryKey: groupKeys.detail(id) });

      return queryClient.invalidateQueries({ queryKey: groupKeys.all });
    },
  });
}
