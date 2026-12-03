import { useFocusEffect } from 'expo-router';
import { useCallback, useRef } from 'react';

/**
 * Refaz a consulta sempre que a tela volta a ficar em foco (ex.: ao retornar
 * para a aba), ignorando o primeiro foco, em que a consulta já é feita.
 */
export function useRefreshOnFocus(refetch: () => unknown) {
  const isFirstFocus = useRef(true);

  useFocusEffect(
    useCallback(() => {
      if (isFirstFocus.current) {
        isFirstFocus.current = false;
        return;
      }

      void refetch();
    }, [refetch]),
  );
}
