import type { PropsWithChildren } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomNavigation } from './BottomNavigation';
import { Header } from './Header';

export function AppLayout({
  children,
  active,
}: PropsWithChildren<{
  active: 'home' | 'herd' | 'terrains' | 'feeding';
}>) {
  return (
    <SafeAreaView edges={['top', 'left', 'right']} className='flex-1 bg-[#94c4ab]'>
      <Header />
      <View className='flex-1 rounded-t-2xl bg-white'>
        {children}
        <BottomNavigation active={active} />
      </View>
    </SafeAreaView>
  );
}
