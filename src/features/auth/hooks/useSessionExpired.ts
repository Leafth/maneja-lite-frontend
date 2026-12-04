import { useEffect } from 'react';

import { setSessionExpiredHandler } from '@/infrastructure/api';

import { sessionService } from '../services/session.service';

export function useSessionExpired() {
  useEffect(() => {
    return setSessionExpiredHandler(() => sessionService.end());
  }, []);
}
