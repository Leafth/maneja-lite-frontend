import type { PropsWithChildren } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Header } from './Header';

// A bottom bar é renderizada pelo navegador de abas em src/app/(privado)/(tabs)/_layout.tsx,
// que também trata a área segura inferior.
export function AppLayout({ children }: PropsWithChildren) {
  return (
    <SafeAreaView edges={['top', 'left', 'right']} className='flex-1 bg-[#94c4ab]'>
      <Header />
      <View className='flex-1 rounded-t-2xl bg-white'>{children}</View>
    </SafeAreaView>
  );
}
