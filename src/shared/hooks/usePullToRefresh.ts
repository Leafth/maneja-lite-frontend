import { useCallback, useState } from 'react';

/**
 * Estado do gesto de puxar para atualizar.
 *
 * Use `isRefreshing` no `RefreshControl` em vez de `isRefetching` do React Query:
 * `isRefetching` também fica ativo nas atualizações automáticas (foco da tela,
 * polling, invalidação), o que exibe o indicador e desloca a lista sem o usuário
 * ter puxado.
 */
export function usePullToRefresh(refresh: () => Promise<unknown>) {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setIsRefreshing(true);
    void refresh().finally(() => setIsRefreshing(false));
  }, [refresh]);

  return { isRefreshing, onRefresh };
}
