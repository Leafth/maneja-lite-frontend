import { useMutation } from '@tanstack/react-query';

import { authService } from '../services/auth.service';
import { sessionService } from '../services/session.service';
import type { LoginCredentials } from '../types/auth.types';

export function useLogin() {
  return useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      const session = await authService.login(credentials);

      await sessionService.start(session);

      return session.user;
    },
  });
}
