import { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';

import { LandStatusBadge } from '@/features/lands/components';
import type { Land } from '@/features/lands/types';
import { AppText } from '@/shared/components';

import { useCurrentOccupationByLand } from '../hooks';

interface LandSelectionCardProps {
  land: Land;
  isCurrentLand: boolean;
  isSelected: boolean;
  onPress: () => void;
}

export function LandSelectionCard({
  land,
  isCurrentLand,
  isSelected,
  onPress,
}: LandSelectionCardProps) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (land.status !== 'EM_DESCANSO') return;

    const timer = setInterval(() => setNow(Date.now()), 60000);

    return () => clearInterval(timer);
  }, [land.status]);

  const isAvailable = land.status === 'DISPONIVEL' && !isCurrentLand;

  const occupation = useCurrentOccupationByLand(land.status === 'OCUPADO' ? land.id : '');

  const days = land.disponivelEm
    ? Math.max(0, Math.ceil((new Date(land.disponivelEm).getTime() - now) / 86400000))
    : null;

  function getDescription(): string {
    if (land.status === 'OCUPADO') {
      if (occupation.data) {
        return `Ocupado por: ${occupation.data.grupo.nome}`;
      }

      if (isCurrentLand) {
        return 'Terreno atual do grupo';
      }

      if (occupation.isError) {
        return 'Não foi possível consultar o grupo';
      }

      return 'Terreno ocupado';
    }

    if (isCurrentLand) {
      return 'Terreno atual do grupo';
    }

    if (land.status === 'DISPONIVEL') {
      return 'Disponível para receber grupo';
    }

    if (days !== null && days > 0) {
      return `Indisponível por mais ${days} ${days === 1 ? 'dia' : 'dias'}`;
    }

    return 'Terreno em período de descanso';
  }

  return (
    <Pressable
      accessibilityRole='button'
      accessibilityLabel={land.nome}
      accessibilityState={{
        disabled: !isAvailable,
        selected: isSelected,
      }}
      disabled={!isAvailable}
      onPress={onPress}
      className={`gap-1 rounded-2xl border px-4 py-3 ${
        isAvailable
          ? isSelected
            ? 'border-forestGreen-400 bg-forestGreen-50'
            : 'border-neutral-border bg-white'
          : 'border-gray-400 bg-gray-400'
      }`}
    >
      <View className='flex-row items-center justify-between gap-2'>
        <AppText
          weight='semiBold'
          className={`flex-1 ${!isAvailable ? 'text-gray-700' : ''}`}
          numberOfLines={1}
        >
          {land.nome}
        </AppText>

        <LandStatusBadge
          status={land.status}
          muted={!isAvailable}
          label={land.status === 'OCUPADO' ? 'Em Uso' : undefined}
        />
      </View>

      <AppText size='sm' color='muted'>
        {getDescription()}
      </AppText>
    </Pressable>
  );
}
