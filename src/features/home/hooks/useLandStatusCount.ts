import { useMemo } from 'react';

import { useLands } from '@/features/lands/hooks';
import type { LandStatus } from '@/features/lands/types';

export type LandStatusCount = Record<LandStatus, number>;

/**
 * Conta os terrenos por status a partir de GET /terrenos, pois o GET /resumo
 * informa apenas o total. Compartilha o cache com a aba Terrenos.
 */
export function useLandStatusCount() {
  const lands = useLands();

  const counts = useMemo<LandStatusCount>(() => {
    const initial: LandStatusCount = { DISPONIVEL: 0, OCUPADO: 0, EM_DESCANSO: 0 };

    return (lands.data ?? []).reduce((acc, land) => {
      acc[land.status] += 1;
      return acc;
    }, initial);
  }, [lands.data]);

  return { ...lands, counts };
}
