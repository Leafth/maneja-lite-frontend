import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { AppText, Button } from '@/shared/components';
import { landsService } from '../services';
import type { Land } from '../types';
import { LandStatusBadge } from './LandStatusBadge';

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
  const days = land.disponivelEm
    ? Math.max(0, Math.ceil((new Date(land.disponivelEm).getTime() - now) / 86400000))
    : null;
  return (
    <View className='rounded-2xl border border-neutral-border p-1.5'>
      <View className='gap-3 rounded-xl bg-[#F8F8FA] p-4'>
        {land.status === 'DISPONIVEL' && (
          <>
            <AppText color='muted'>Disponível para ocupação</AppText>
            <AppText>Sem grupo alocado</AppText>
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
            <AppText>
              {days === null
                ? 'Data não informada'
                : days === 0
                  ? 'Hoje'
                  : `${days} ${days === 1 ? 'dia' : 'dias'}`}
            </AppText>
            {!!land.disponivelEm && (
              <AppText color='muted' size='sm'>
                {new Date(land.disponivelEm).toLocaleDateString('pt-BR')}
              </AppText>
            )}
          </>
        )}
        <View className='flex-row flex-wrap items-center gap-3'>
          <LandStatusBadge status={land.status} />
          <View className='rounded-full bg-[#1E293B] px-2 py-1'>
            <AppText size='xs' color='white'>
              Descanso: {land.periodoDescanso} {land.periodoDescanso === 1 ? 'dia' : 'dias'}
            </AppText>
          </View>
        </View>
      </View>
    </View>
  );
}
