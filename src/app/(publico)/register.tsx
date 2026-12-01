import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText, Button } from '@/shared/components';

export default function RegisterRoute() {
  return (
    <SafeAreaView className='flex-1 justify-center gap-4 bg-white px-6'>
      <AppText size='3xl' weight='bold' align='center'>
        Cadastro
      </AppText>

      <Button onPress={() => router.back()}>Voltar</Button>
    </SafeAreaView>
  );
}
