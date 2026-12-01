import { QueryClientProvider } from '@tanstack/react-query';
import type { PropsWithChildren } from 'react';

import { useAuthBootstrap, useSessionExpired } from '@/features/auth/hooks';

import { queryClient } from '@/infrastructure/query';

export function AppProviders({ children }: PropsWithChildren) {
  useSessionExpired();
  useAuthBootstrap();

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
