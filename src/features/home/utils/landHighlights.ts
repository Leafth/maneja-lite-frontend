import type { Land } from '@/features/lands/types';
import { daysSince, daysUntil, formatDays, formatShortDate } from '@/shared/utils';

import type { LandOccupationItem } from '../hooks';

const MAX_NAMES = 2;

export interface AvailableLandsDescription {
  /** "Curral Sul, Piquete 2". */
  text: string;
  /** Terrenos livres além dos nomes exibidos; exibido como selo "+N". */
  remaining: number;
}

export function describeAvailableLands(lands: Land[]): AvailableLandsDescription {
  const names = lands.filter((land) => land.status === 'DISPONIVEL').map((land) => land.nome);

  if (!names.length) {
    return { text: 'Nenhum terreno livre para receber grupos', remaining: 0 };
  }

  return {
    text: names.slice(0, MAX_NAMES).join(', '),
    remaining: Math.max(0, names.length - MAX_NAMES),
  };
}

interface InUseState {
  items: LandOccupationItem[];
  occupiedCount: number;
  isPending: boolean;
  isError: boolean;
}

/** Grupo há mais tempo no mesmo terreno: o próximo candidato a ser movimentado. */
export function describeLandsInUse(
  { items, occupiedCount, isPending, isError }: InUseState,
  now: number,
): string {
  if (!occupiedCount) {
    return 'Nenhum grupo alocado em terreno';
  }

  if (isPending) {
    return 'Carregando ocupações...';
  }

  if (isError) {
    return 'Não foi possível carregar as ocupações';
  }

  const longest = items
    .map(({ land, occupation }) => ({
      land,
      group: occupation.grupo,
      days: daysSince(occupation.dataEntrada, now),
    }))
    .sort((a, b) => b.days - a.days)[0];

  if (!longest) {
    return 'Nenhuma ocupação encontrada';
  }

  return `Há mais tempo: ${longest.group.nome} no ${longest.land.nome}, ${formatDays(longest.days)}`;
}

/** Terreno em descanso que libera primeiro. */
export function describeRestingLands(lands: Land[], now: number): string {
  const next = lands
    .filter(
      (land): land is Land & { disponivelEm: string } =>
        land.status === 'EM_DESCANSO' && !!land.disponivelEm,
    )
    .map((land) => ({ land, days: daysUntil(land.disponivelEm, now) }))
    .sort((a, b) => a.days - b.days)[0];

  if (!next) {
    return 'Nenhum terreno em descanso';
  }

  const when = next.days === 0 ? 'hoje' : `em ${formatDays(next.days)}`;

  return `Próximo: ${next.land.nome} libera ${when} (${formatShortDate(next.land.disponivelEm)})`;
}
