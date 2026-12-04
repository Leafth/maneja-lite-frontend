import { ActivityIndicator, View } from 'react-native';

import colors from '@/styles/colors';

import { AppText } from './AppText';

interface ILoadingStateProps {
  /** Texto opcional abaixo do indicador. */
  label?: string;
}

/** Estado de carregamento de uma área da tela (lista, seção ou conteúdo principal). */
export function LoadingState({ label }: ILoadingStateProps) {
  return (
    <View
      className='flex-1 items-center justify-center gap-3 p-5'
      accessible
      accessibilityRole='progressbar'
      accessibilityLabel={label ?? 'Carregando'}
    >
      <ActivityIndicator color={colors.forestGreen[400]} />
      {label && (
        <AppText size='sm' color='muted' align='center'>
          {label}
        </AppText>
      )}
    </View>
  );
}
