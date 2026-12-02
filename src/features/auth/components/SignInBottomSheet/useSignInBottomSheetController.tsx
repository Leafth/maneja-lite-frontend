import type { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useImperativeHandle, useRef } from 'react';
import type { Ref } from 'react';
import type { TextInputInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { ISignInBottomSheet } from './ISignInBottomSheet';

export function useSignInBottomSheetController(ref: Ref<ISignInBottomSheet>) {
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);

  const passwordInputRef = useRef<TextInputInstance>(null);

  const { bottom } = useSafeAreaInsets();

  useImperativeHandle(ref, () => ({
    open: () => bottomSheetModalRef.current?.present(),
  }));

  return {
    bottom,
    bottomSheetModalRef,
    passwordInputRef,
  };
}
