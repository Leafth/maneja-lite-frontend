import { QueryClientProvider } from '@tanstack/react-query';
import type { PropsWithChildren } from 'react';

import { useAuthBootstrap } from '@/features/auth/hooks';
import { queryClient } from '@/infrastructure/query';

export function AppProviders({ children }: PropsWithChildren) {
  useAuthBootstrap();

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
