import { useQuery } from '@tanstack/react-query';

import { occupationsService } from '../services';

import { occupationKeys } from './occupationKeys';

export function useOccupationHistoryByGroup(groupId: string) {
  return useQuery({
    queryKey: occupationKeys.historyByGroup(groupId),
    queryFn: () => occupationsService.historyByGroup(groupId),
    enabled: Boolean(groupId),
  });
}
