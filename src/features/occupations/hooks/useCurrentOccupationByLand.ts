import { useQuery } from '@tanstack/react-query';

import { occupationsService } from '../services';

import { occupationKeys } from './occupationKeys';

interface CurrentOccupationOptions {
  enabled?: boolean;
  staleTime?: number;
  refetchInterval?: number;
}

export function useCurrentOccupationByLand(landId: string, options: CurrentOccupationOptions = {}) {
  const { enabled = true, ...queryOptions } = options;

  return useQuery({
    queryKey: occupationKeys.currentByLand(landId),
    queryFn: () => occupationsService.currentByLand(landId),
    enabled: Boolean(landId) && enabled,
    ...queryOptions,
  });
}
