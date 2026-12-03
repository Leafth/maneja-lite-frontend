import { ActivityIndicator, View } from 'react-native';

import type { LandStatus } from '@/features/lands/types';
import { AppText, Button } from '@/shared/components';
import colors from '@/styles/colors';

import type { useOccupationHistoryByGroup, useOccupationHistoryByLand } from '../hooks';

interface HistoryItem {
  id: string;
  title: string;
  description: string;
}

interface HistorySectionProps {
  items: HistoryItem[];
  isPending: boolean;
  isError: boolean;
  errorMessage?: string;
  onRetry: () => void;
}

function formatDate(value: string): string {
  return new Date(value).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

function formatPeriod(start: string, end: string | null): string {
  const startDate = formatDate(start);

  if (!end) {
    return `Desde ${startDate}`;
  }

  const endDate = formatDate(end);

  if (startDate.slice(-4) === endDate.slice(-4)) {
    return `${startDate.slice(0, 5)} — ${endDate}`;
  }

  return `${startDate} — ${endDate}`;
}

function HistorySection({ items, isPending, isError, errorMessage, onRetry }: HistorySectionProps) {
  return (
    <View className='mt-6'>
      <AppText color='muted' weight='medium' className='mb-3'>
        Histórico
      </AppText>

      {isPending ? (
        <View className='items-center py-6'>
          <ActivityIndicator color={colors.forestGreen[400]} />
        </View>
      ) : isError ? (
        <View className='gap-3 py-4'>
          <AppText color='error' size='sm' align='center'>
            {errorMessage ?? 'Não foi possível carregar o histórico.'}
          </AppText>

          <Button variant='secondary' onPress={onRetry}>
            Tentar novamente
          </Button>
        </View>
      ) : items.length === 0 ? (
        <AppText color='muted' align='center' className='py-6'>
          Nenhuma movimentação registrada.
        </AppText>
      ) : (
        <View>
          {items.map((item) => (
            <View key={item.id} className='gap-1 border-b border-gray-400 px-3 py-4'>
              <AppText>{item.title}</AppText>

              <AppText color='muted' weight='medium'>
                {item.description}
              </AppText>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

interface GroupOccupationHistoryProps {
  history: ReturnType<typeof useOccupationHistoryByGroup>;
}

export function GroupOccupationHistory({ history }: GroupOccupationHistoryProps) {
  const occupations = history.data ?? [];

  const items: HistoryItem[] = occupations.map((occupation, index) => {
    const previous = occupations[index + 1];

    const isTransfer =
      previous?.dataSaida != null &&
      new Date(previous.dataSaida).getTime() === new Date(occupation.dataEntrada).getTime();

    return {
      id: occupation.id,
      title: isTransfer
        ? `${previous.terreno.nome} → ${occupation.terreno.nome}`
        : `Entrada em ${occupation.terreno.nome}`,
      description: formatDate(occupation.dataEntrada),
    };
  });

  return (
    <HistorySection
      items={items}
      isPending={history.isPending}
      isError={history.isError}
      errorMessage={history.error?.message}
      onRetry={() => void history.refetch()}
    />
  );
}

interface LandOccupationHistoryProps {
  history: ReturnType<typeof useOccupationHistoryByLand>;
  status: LandStatus;
}

export function LandOccupationHistory({ history, status }: LandOccupationHistoryProps) {
  const occupations = history.data ?? [];

  const items: HistoryItem[] = occupations.flatMap((occupation, index) => {
    const entries: HistoryItem[] = [];

    if (occupation.dataSaida && occupation.descansoAte) {
      const isCurrentRest = index === 0 && status === 'EM_DESCANSO';

      entries.push({
        id: `${occupation.id}-rest`,
        title: 'Em descanso',
        description: formatPeriod(
          occupation.dataSaida,
          isCurrentRest ? null : occupation.descansoAte,
        ),
      });
    }

    entries.push({
      id: occupation.id,
      title: `Ocupado por ${occupation.grupo.nome}`,
      description: formatPeriod(occupation.dataEntrada, occupation.dataSaida),
    });

    return entries;
  });

  return (
    <HistorySection
      items={items}
      isPending={history.isPending}
      isError={history.isError}
      errorMessage={history.error?.message}
      onRetry={() => void history.refetch()}
    />
  );
}
