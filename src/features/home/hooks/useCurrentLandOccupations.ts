import { useQueries, useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';

import type { Land } from '@/features/lands/types';
import { occupationKeys } from '@/features/occupations/hooks';
import { occupationsService } from '@/features/occupations/services';
import type { OccupationWithGroup } from '@/features/occupations/types';

export interface LandOccupationItem {
  land: Land;
  occupation: OccupationWithGroup;
}

/**
 * Busca, em paralelo, a ocupação atual de cada terreno em uso. Não há endpoint
 * que liste todas as ocupações; usa as mesmas chaves do detalhe do terreno,
 * compartilhando o cache.
 */
export function useCurrentLandOccupations(lands: Land[] | undefined) {
  const queryClient = useQueryClient();
  const occupiedLands = (lands ?? []).filter((land) => land.status === 'OCUPADO');

  const result = useQueries({
    queries: occupiedLands.map((land) => ({
      queryKey: occupationKeys.currentByLand(land.id),
      queryFn: () => occupationsService.currentByLand(land.id),
    })),
    combine: (results) => ({
      isPending: results.some((query) => query.isPending),
      isError: results.some((query) => query.isError),
      error: results.find((query) => query.error)?.error ?? null,
      items: results.flatMap((query, index): LandOccupationItem[] =>
        query.data ? [{ land: occupiedLands[index], occupation: query.data }] : [],
      ),
    }),
  });

  const refetch = useCallback(
    () =>
      queryClient.refetchQueries({
        queryKey: occupationKeys.lands(),
        type: 'active',
      }),
    [queryClient],
  );

  return { ...result, refetch };
}
