import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { ChevronRightIcon } from 'lucide-react-native';
import { Pressable, View } from 'react-native';
import { AppText } from '@/shared/components';
import { landsService } from '../services';
import type { Land } from '../types';
import { LandStatusBadge } from './LandStatusBadge';

export function LandCard({ land, onPress }: { land: Land; onPress: () => void }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(timer);
  }, []);
  const occupation = useQuery({
    queryKey: ['lands', land.id, 'occupation'],
    queryFn: () => landsService.currentOccupation(land.id),
    enabled: land.status === 'OCUPADO',
  });
  const days = land.disponivelEm
    ? Math.max(0, Math.ceil((new Date(land.disponivelEm).getTime() - now) / 86400000))
    : null;
  const subtitle =
    land.status === 'DISPONIVEL'
      ? 'Sem grupo alocado'
      : land.status === 'OCUPADO'
        ? occupation.data
          ? `Ocupado por: ${occupation.data.grupo.nome}`
          : occupation.isError
            ? 'Não foi possível consultar o grupo'
            : 'Consultando grupo…'
        : days === null
          ? 'Em descanso'
          : days === 0
            ? 'Disponível hoje'
            : `Disponível em ${days} ${days === 1 ? 'dia' : 'dias'}`;
  return (
    <Pressable
      accessibilityRole='button'
      accessibilityLabel={`Ver ${land.nome}`}
      onPress={onPress}
      className='gap-2 rounded-2xl border border-neutral-border bg-white p-4'
    >
      <View className='flex-row items-center gap-2'>
        <AppText weight='semiBold' className='shrink' numberOfLines={1}>
          {land.nome}
        </AppText>
        <LandStatusBadge status={land.status} />
        <View className='flex-1' />
        <ChevronRightIcon size={18} color='#18181b' />
      </View>
      <AppText size='sm' color='muted'>
        {subtitle}
      </AppText>
    </Pressable>
  );
}
