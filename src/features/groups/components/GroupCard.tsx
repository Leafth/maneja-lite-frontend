import { ArrowRightLeftIcon, ChevronRightIcon } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { AppText } from '@/shared/components';
import colors from '@/styles/colors';

import type { Group } from '../types';

interface GroupCardProps {
  group: Group;
  onPress: () => void;
  onMove: () => void;
}

export function GroupCard({ group, onPress, onMove }: GroupCardProps) {
  return (
    <View className='rounded-2xl border border-neutral-border bg-white p-4'>
      <Pressable
        accessibilityRole='button'
        accessibilityLabel={`Abrir grupo ${group.nome}`}
        onPress={onPress}
        className='flex-row items-center justify-between'
      >
        <View className='flex-1 gap-1'>
          <AppText weight='semiBold'>{group.nome}</AppText>
          <AppText size='sm' color='muted'>
            {group.quantidade} {group.quantidade === 1 ? 'animal' : 'animais'}
          </AppText>
        </View>

        <ChevronRightIcon size={20} color={colors.gray[700]} />
      </Pressable>

      <Pressable
        accessibilityRole='button'
        accessibilityLabel={`Movimentar grupo ${group.nome}`}
        onPress={onMove}
        className='mt-5 h-[40px] w-[92px] flex-row items-center justify-center gap-1.5 rounded-xl bg-[#648FF2] active:opacity-80'
      >
        <AppText size='sm' weight='medium' className='text-forestGreen-50'>
          Mover
        </AppText>
        <ArrowRightLeftIcon size={16} color={colors.forestGreen[50]} />
      </Pressable>
    </View>
  );
}
