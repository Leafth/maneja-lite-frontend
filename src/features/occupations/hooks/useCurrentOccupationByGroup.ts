import { useQuery } from '@tanstack/react-query';

import { occupationsService } from '../services';

import { occupationKeys } from './occupationKeys';

interface CurrentOccupationOptions {
  staleTime?: number;
  refetchInterval?: number;
}

export function useCurrentOccupationByGroup(
  groupId: string,
  options: CurrentOccupationOptions = {},
) {
  return useQuery({
    queryKey: occupationKeys.currentByGroup(groupId),
    queryFn: () => occupationsService.currentByGroup(groupId),
    enabled: Boolean(groupId),
    ...options,
  });
}
