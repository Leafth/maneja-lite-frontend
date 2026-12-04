const DAY_IN_MS = 86_400_000;

const shortDateFormatter = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit' });

/** Dias completos decorridos desde `date` (nunca negativo). */
export function daysSince(date: string | Date, now: number = Date.now()): number {
  return Math.max(0, Math.floor((now - new Date(date).getTime()) / DAY_IN_MS));
}

/** Dias restantes até `date`, arredondados para cima (nunca negativo). */
export function daysUntil(date: string | Date, now: number = Date.now()): number {
  return Math.max(0, Math.ceil((new Date(date).getTime() - now) / DAY_IN_MS));
}

/** "1 dia", "3 dias". */
export function formatDays(days: number): string {
  return `${days} ${days === 1 ? 'dia' : 'dias'}`;
}

/** "05/12". */
export function formatShortDate(date: string | Date): string {
  return shortDateFormatter.format(new Date(date));
}
