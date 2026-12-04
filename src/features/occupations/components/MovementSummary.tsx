import { ArrowRightIcon, TriangleAlertIcon } from 'lucide-react-native';
import { View } from 'react-native';

import type { Group } from '@/features/groups/types';
import type { Land } from '@/features/lands/types';
import { AppText } from '@/shared/components';
import colors from '@/styles/colors';

interface MovementSummaryProps {
  group: Group;
  origin: Land | null;
  destination: Land;
}

export function MovementSummary({ group, origin, destination }: MovementSummaryProps) {
  return (
    <View className='gap-2 rounded-2xl border border-gray-400 bg-white p-2'>
      <View className='px-2 py-3'>
        <AppText weight='medium'>Confirmar Movimentação</AppText>
      </View>

      <View className='gap-5 rounded-lg bg-gray-100 p-2 py-4'>
        <View className='gap-1'>
          <AppText weight='medium'>Grupo</AppText>
          <AppText color='muted'>{group.nome}</AppText>
        </View>

        <View className='gap-1'>
          <AppText weight='medium'>Quantidade</AppText>

          <AppText color='muted'>
            {group.quantidade} {group.quantidade === 1 ? 'animal' : 'animais'}
          </AppText>
        </View>

        <View className='flex-row items-center gap-3'>
          <View className='flex-1 gap-1'>
            <AppText weight='medium'>De</AppText>

            <AppText color='muted'>{origin?.nome ?? 'Sem terreno alocado'}</AppText>
          </View>

          <ArrowRightIcon size={20} color={colors.black[700]} />

          <View className='flex-1 gap-1'>
            <AppText weight='medium'>Para</AppText>

            <AppText color='muted'>{destination.nome}</AppText>
          </View>
        </View>
      </View>

      {origin && (
        <View className='flex-row items-center gap-3 rounded-xl border border-support-warning-border bg-support-warning-bg p-2'>
          <TriangleAlertIcon size={18} color={colors.support.warning.text} />

          <AppText size='xs' className='flex-1' style={{ color: colors.support.warning.text }}>
            {origin.nome} iniciará automaticamente o período de descanso de {origin.periodoDescanso}{' '}
            {origin.periodoDescanso === 1 ? 'dia' : 'dias'}.
          </AppText>
        </View>
      )}
    </View>
  );
}
