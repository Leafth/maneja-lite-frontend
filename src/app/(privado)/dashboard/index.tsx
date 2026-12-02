import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth, useLogout } from '@/features/auth';
import { AppText, Button } from '@/shared/components';

export default function DashboardRoute() {
  const { user } = useAuth();
  const logout = useLogout();

  return (
    <SafeAreaView className='flex-1 bg-white px-6'>
      <View className='flex-1 items-center justify-center gap-2'>
        <AppText size='3xl' weight='bold' align='center'>
          Bem-vindo, {user?.name}!
        </AppText>

        <AppText color='muted' align='center'>
          Você está conectado ao Maneja Lite.
        </AppText>
      </View>

      <View className='pb-6'>
        <Button
          isLoading={logout.isPending}
          disabled={logout.isPending}
          onPress={() => logout.mutate()}
        >
          Sair da conta
        </Button>
      </View>
    </SafeAreaView>
  );
}
