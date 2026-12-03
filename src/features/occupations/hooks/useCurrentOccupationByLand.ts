import { useQuery } from '@tanstack/react-query';

import { occupationsService } from '../services';

import { occupationKeys } from './occupationKeys';

export function useCurrentOccupationByLand(landId: string) {
  return useQuery({
    queryKey: occupationKeys.currentByLand(landId),
    queryFn: () => occupationsService.currentByLand(landId),
    enabled: Boolean(landId),
  });
}
