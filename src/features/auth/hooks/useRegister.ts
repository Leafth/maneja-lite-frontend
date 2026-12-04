import { useMutation } from '@tanstack/react-query';

import { authService } from '../services/auth.service';
import type { RegisterCredentials } from '../types/auth.types';

export function useRegister() {
  return useMutation({
    mutationFn: (credentials: RegisterCredentials) => authService.register(credentials),
  });
}
