import { useEffect } from 'react';

import { sessionService } from '../services/session.service';

let initialization: Promise<void> | null = null;

export function useAuthBootstrap() {
  useEffect(() => {
    if (!initialization) {
      initialization = sessionService.restore().finally(() => {
        initialization = null;
      });
    }
  }, []);
}
