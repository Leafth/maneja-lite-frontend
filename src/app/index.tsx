import { Redirect } from 'expo-router';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '@/features/auth';
import { sessionService } from '@/features/auth/services';
import { AppText, Button } from '@/shared/components';

export default function Index() {
  const { isAuthenticated, hasSessionError } = useAuth();

  if (hasSessionError) {
    return (
      <SafeAreaView className='flex-1 bg-white'>
        <View className='flex-1 justify-center gap-4 px-6'>
          <AppText size='xl' weight='bold' align='center'>
            Não foi possível restaurar sua sessão
          </AppText>

          <AppText color='muted' align='center'>
            Verifique sua conexão e tente novamente.
          </AppText>

          <Button onPress={() => void sessionService.restore()}>Tentar novamente</Button>
        </View>
      </SafeAreaView>
    );
  }

  if (isAuthenticated) {
    return <Redirect href='/(privado)/(tabs)/dashboard' />;
  }

  return <Redirect href='/(publico)/login' />;
}
