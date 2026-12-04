import { useQuery } from '@tanstack/react-query';

import { occupationsService } from '../services';

import { occupationKeys } from './occupationKeys';

export function useOccupation(id: string) {
  return useQuery({
    queryKey: occupationKeys.detail(id),
    queryFn: () => occupationsService.getById(id),
    enabled: Boolean(id),
  });
}
