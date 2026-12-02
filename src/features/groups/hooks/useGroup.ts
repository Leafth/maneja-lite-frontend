import { useQuery } from '@tanstack/react-query';

import { groupsService } from '../services';
import { groupKeys } from './groupKeys';

export function useGroup(id: string | undefined) {
  return useQuery({
    queryKey: groupKeys.detail(id ?? ''),
    queryFn: () => groupsService.getById(id as string),
    enabled: !!id,
  });
}
