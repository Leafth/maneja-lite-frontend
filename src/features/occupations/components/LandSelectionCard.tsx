import { Pressable, View } from 'react-native';
import { useState } from 'react';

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
  const [now] = useState(() => Date.now());
  const isAvailable = land.status === 'DISPONIVEL' && !isCurrentLand;

  const { data: currentOccupation } = useCurrentOccupationByLand(
    land.status === 'OCUPADO' && !isCurrentLand ? land.id : '',
  );

  function getDescription(): string {
    if (isCurrentLand) {
      return 'Terreno atual do grupo';
    }

    if (land.status === 'DISPONIVEL') {
      return 'Disponível para receber grupo';
    }

    if (land.status === 'OCUPADO') {
      return currentOccupation?.grupo.nome
        ? `Ocupado por: ${currentOccupation.grupo.nome}`
        : 'Ocupado por outro grupo';
    }

    if (land.disponivelEm) {
      const availableAt = new Date(land.disponivelEm).getTime();

      const remainingDays = Math.ceil((availableAt - now) / 86_400_000);

      if (remainingDays > 0) {
        return remainingDays === 1
          ? 'Indisponível por mais 1 dia'
          : `Indisponível por mais ${remainingDays} dias`;
      }
    }

    return 'Terreno em período de descanso';
  }

  return (
    <Pressable
      accessibilityRole='button'
      accessibilityState={{
        disabled: !isAvailable,
        selected: isSelected,
      }}
      disabled={!isAvailable}
      onPress={onPress}
      className={`border-black/10 gap-2 rounded-2xl border p-4 ${
        isAvailable ? 'bg-white' : 'bg-black/5 opacity-60'
      }`}
    >
      <View className='flex-row items-center justify-between gap-2'>
        <View className='flex-1'>
          <AppText weight='bold'>{land.nome}</AppText>
        </View>

        <LandStatusBadge status={land.status} />
      </View>

      <AppText color='muted'>{getDescription()}</AppText>

      {isSelected && <AppText weight='bold'>Terreno selecionado</AppText>}
    </Pressable>
  );
}
