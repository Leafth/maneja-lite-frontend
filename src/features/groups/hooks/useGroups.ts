import { useQuery } from '@tanstack/react-query';

import { groupsService } from '../services';
import { groupKeys } from './groupKeys';

export function useGroups() {
  return useQuery({
    queryKey: groupKeys.all,
    queryFn: () => groupsService.list(),
  });
}
