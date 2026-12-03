import { useFocusEffect } from 'expo-router';
import { setStatusBarStyle } from 'expo-status-bar';
import { ChevronLeftIcon } from 'lucide-react-native';
import { useCallback } from 'react';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/shared/components';
import colors from '@/styles/colors';

interface OccupationsLayoutProps {
  title: string;
  children: ReactNode;
  onBack: () => void;
}

export function OccupationsLayout({ title, children, onBack }: OccupationsLayoutProps) {
  useFocusEffect(
    useCallback(() => {
      setStatusBarStyle('light');

      return () => setStatusBarStyle('dark');
    }, []),
  );

  return (
    <SafeAreaView edges={['top', 'left', 'right']} className='flex-1 bg-forestGreen-900'>
      <View className='h-16 flex-row items-center gap-2'>
        <Pressable
          className='h-12 w-12 items-center justify-center'
          accessibilityRole='button'
          accessibilityLabel='Voltar'
          onPress={onBack}
        >
          <ChevronLeftIcon size={20} color={colors.white} />
        </Pressable>

        <AppText color='white' weight='medium' className='flex-1' numberOfLines={1}>
          {title}
        </AppText>
      </View>

      <SafeAreaView edges={['bottom']} className='flex-1 bg-white'>
        {children}
      </SafeAreaView>
    </SafeAreaView>
  );
}
