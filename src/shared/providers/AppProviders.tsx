import { QueryClientProvider } from '@tanstack/react-query';
import type { PropsWithChildren } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { useAuthBootstrap, useSessionExpired } from '@/features/auth/hooks';

import { queryClient } from '@/infrastructure/query';

import { AppToast } from '@/shared/components';

export function AppProviders({ children }: PropsWithChildren) {
  useSessionExpired();
  useAuthBootstrap();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          {children}
          <AppToast />
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
