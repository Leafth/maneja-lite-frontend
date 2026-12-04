import { useAuthStore } from '../stores';

export function useAuth() {
  const user = useAuthStore((state) => state.user);
  const status = useAuthStore((state) => state.status);

  return {
    user,
    status,
    isAuthenticated: status === 'authenticated',
    isInitializing: status === 'initializing',
    hasSessionError: status === 'error',
  };
}
