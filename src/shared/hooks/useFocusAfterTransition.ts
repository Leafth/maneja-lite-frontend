import { useNavigation } from 'expo-router';
import type { NativeStackNavigationProp } from 'expo-router/native-stack';
import { useEffect, type RefObject } from 'react';

interface Focusable {
  focus: () => void;
}

/**
 * Foca o campo quando a animação de entrada da tela termina.
 *
 * Prefira a `autoFocus`: com ela o teclado abre durante a transição e a tela é
 * redimensionada no meio da animação, causando atraso e exibindo o fundo da janela.
 */
export function useFocusAfterTransition(ref: RefObject<Focusable | null>) {
  const navigation = useNavigation<NativeStackNavigationProp<Record<string, object | undefined>>>();

  useEffect(
    () =>
      navigation.addListener('transitionEnd', (event) => {
        if (!event.data.closing) ref.current?.focus();
      }),
    [navigation, ref],
  );
}
