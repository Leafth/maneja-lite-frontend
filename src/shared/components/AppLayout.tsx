import type { PropsWithChildren } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Header, type HeaderVariant } from './Header';

interface IAppLayoutProps {
  headerVariant?: HeaderVariant;
}

// A bottom bar é renderizada pelo navegador de abas em src/app/(privado)/(tabs)/_layout.tsx,
// que também trata a área segura inferior.
export function AppLayout({ children, headerVariant }: PropsWithChildren<IAppLayoutProps>) {
  return (
    <SafeAreaView edges={['top', 'left', 'right']} className='flex-1 bg-[#94c4ab]'>
      <Header variant={headerVariant} />
      {/* overflow-hidden: fundos das telas respeitam o arredondamento do topo. */}
      <View className='flex-1 overflow-hidden rounded-t-2xl bg-white'>{children}</View>
    </SafeAreaView>
  );
}
