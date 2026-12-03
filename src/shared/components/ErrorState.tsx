import { View } from 'react-native';

import { AppText } from './AppText';
import { Button } from './Button';

interface IErrorStateProps {
  message: string;
  title?: string;
  onRetry?: () => void;
  isRetrying?: boolean;
  retryLabel?: string;
}

/** Estado de erro com opção de tentar novamente. */
export function ErrorState({
  message,
  title = 'Algo deu errado',
  onRetry,
  isRetrying,
  retryLabel = 'Tentar novamente',
}: IErrorStateProps) {
  return (
    <View
      className='flex-1 items-center justify-center gap-4 px-6'
      accessibilityLiveRegion='polite'
    >
      <View className='items-center gap-1'>
        <AppText weight='semiBold' align='center'>
          {title}
        </AppText>
        <AppText color='muted' align='center'>
          {message}
        </AppText>
      </View>

      {onRetry && (
        <Button variant='secondary' size='md' isLoading={isRetrying} onPress={onRetry}>
          {retryLabel}
        </Button>
      )}
    </View>
  );
}
