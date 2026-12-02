import { ChevronRightIcon } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { AppText } from '@/shared/components';
import colors from '@/styles/colors';

import type { Group } from '../types';

interface GroupCardProps {
  group: Group;
  onPress: () => void;
}

export function GroupCard({ group, onPress }: GroupCardProps) {
  return (
    <Pressable
      accessibilityRole='button'
      accessibilityLabel={`Abrir grupo ${group.nome}`}
      onPress={onPress}
      className='flex-row items-center justify-between rounded-2xl border border-neutral-border bg-white p-4'
    >
      <View className='flex-1 gap-1'>
        <AppText weight='semiBold'>{group.nome}</AppText>
        <AppText size='sm' color='muted'>
          {group.quantidade} {group.quantidade === 1 ? 'animal' : 'animais'}
        </AppText>
      </View>

      <ChevronRightIcon size={20} color={colors.gray[700]} />
    </Pressable>
  );
}
