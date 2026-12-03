import { useRouter, type Href } from 'expo-router';
import { useCallback } from 'react';

/**
 * Volta para a tela anterior da pilha atual. Quando não há histórico
 * (ex.: rota aberta por deep link), substitui pela rota de fallback.
 *
 * Evite `router.replace` para "voltar": dentro da pilha de uma aba ele
 * empilha uma nova cópia da tela de destino em vez de desempilhar.
 */
export function useGoBack(fallback: Href) {
  const router = useRouter();

  return useCallback(() => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace(fallback);
  }, [router, fallback]);
}
