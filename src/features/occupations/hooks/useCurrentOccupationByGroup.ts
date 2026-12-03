import { useQuery } from '@tanstack/react-query';

import { occupationsService } from '../services';

import { occupationKeys } from './occupationKeys';

export function useCurrentOccupationByGroup(groupId: string) {
  return useQuery({
    queryKey: occupationKeys.currentByGroup(groupId),
    queryFn: () => occupationsService.currentByGroup(groupId),
    enabled: Boolean(groupId),
  });
}
