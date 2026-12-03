import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { useOccupationHistoryByLand } from '@/features/occupations/hooks';
import { AppText, Button } from '@/shared/components';

import { landsService } from '../services';
import type { Land } from '../types';

import { LandStatusBadge } from './LandStatusBadge';

const DAY_IN_MS = 86_400_000;

export function LandSummary({ land }: { land: Land }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60000);

    return () => clearInterval(timer);
  }, []);

  const occupation = useQuery({
    queryKey: ['lands', land.id, 'occupation'],
    queryFn: () => landsService.currentOccupation(land.id),
    enabled: land.status === 'OCUPADO',
    staleTime: 0,
    refetchInterval: 60000,
  });

  const history = useOccupationHistoryByLand(land.id);

  const lastOccupation = history.data?.find((item) => item.dataSaida !== null);

  const remainingDays = land.disponivelEm
    ? Math.max(0, Math.ceil((new Date(land.disponivelEm).getTime() - now) / DAY_IN_MS))
    : null;

  const availableDays = lastOccupation?.descansoAte
    ? Math.max(0, Math.floor((now - new Date(lastOccupation.descansoAte).getTime()) / DAY_IN_MS))
    : null;

  return (
    <View className='rounded-2xl border border-gray-400 bg-white p-2'>
      <View className='rounded-2xl bg-gray-100 px-2 py-4'>
        <View className='gap-1'>
          {land.status === 'DISPONIVEL' && (
            <>
              <AppText weight='medium'>Sem grupo alocado</AppText>

              <AppText color='muted'>
                {availableDays === null
                  ? 'Disponível para ocupação'
                  : availableDays === 0
                    ? 'Livre desde hoje'
                    : `Livre há ${availableDays} ${availableDays === 1 ? 'dia' : 'dias'}`}
              </AppText>
            </>
          )}

          {land.status === 'OCUPADO' && (
            <>
              <AppText color='muted'>Ocupado por</AppText>

              {occupation.isError ? (
                <>
                  <AppText size='sm' color='error'>
                    {occupation.error.message}
                  </AppText>

                  <Button variant='secondary' size='md' onPress={() => void occupation.refetch()}>
                    Tentar novamente
                  </Button>
                </>
              ) : (
                <AppText weight='medium'>
                  {occupation.isPending
                    ? 'Consultando grupo…'
                    : (occupation.data?.grupo.nome ?? 'Grupo não informado')}
                </AppText>
              )}
            </>
          )}

          {land.status === 'EM_DESCANSO' && (
            <>
              <AppText color='muted'>Disponível em</AppText>

              <AppText weight='medium'>
                {remainingDays === null
                  ? 'Data não informada'
                  : remainingDays === 0
                    ? 'Hoje'
                    : `${remainingDays} ${remainingDays === 1 ? 'dia' : 'dias'}`}
              </AppText>

              {lastOccupation && (
                <AppText color='muted'>Último grupo: {lastOccupation.grupo.nome}</AppText>
              )}
            </>
          )}
        </View>

        <View className='mt-4 flex-row flex-wrap items-center gap-4'>
          <LandStatusBadge status={land.status} />

          <View className='min-h-[26px] justify-center rounded-xl bg-black-600 px-2'>
            <AppText size='xs' weight='medium' color='white'>
              Descanso: {land.periodoDescanso} {land.periodoDescanso === 1 ? 'dia' : 'dias'}
            </AppText>
          </View>
        </View>
      </View>
    </View>
  );
}
