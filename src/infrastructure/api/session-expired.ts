type SessionExpiredHandler = () => Promise<void>;

let handler: SessionExpiredHandler | null = null;

export function setSessionExpiredHandler(callback: SessionExpiredHandler): () => void {
  handler = callback;

  return () => {
    if (handler === callback) {
      handler = null;
    }
  };
}

export async function notifySessionExpired(): Promise<void> {
  await handler?.();
}
