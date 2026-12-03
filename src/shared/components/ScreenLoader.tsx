import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View } from 'react-native';

import colors from '@/styles/colors';

import { Logo } from './Logo';

/** Carregamento em tela cheia com a marca (frame "Load" do design). */
export function ScreenLoader() {
  return (
    <View
      className='flex-1 items-center justify-center gap-12 bg-forestGreen-600'
      accessible
      accessibilityRole='progressbar'
      accessibilityLabel='Carregando'
    >
      <StatusBar style='light' />
      <View className='absolute inset-0 bg-support-green opacity-10' />
      <Logo width={179} height={55} />
      <ActivityIndicator color={colors.white} />
    </View>
  );
}
