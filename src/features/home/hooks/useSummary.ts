import { useQuery } from '@tanstack/react-query';

import { useRefreshOnFocus } from '@/shared/hooks';

import { summaryService } from '../services';
import { summaryKeys } from './summaryKeys';

export function useSummary() {
  const query = useQuery({
    queryKey: summaryKeys.all,
    queryFn: () => summaryService.get(),
  });

  // Os totais mudam em outras abas (cadastros e exclusões); atualiza ao voltar para o Início.
  useRefreshOnFocus(query.refetch);

  return query;
}
