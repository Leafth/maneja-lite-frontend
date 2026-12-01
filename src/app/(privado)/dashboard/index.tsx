import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth, useLogout } from '@/features/auth';
import { AppText, Button } from '@/shared/components';

export default function HomeRoute() {
  const { user } = useAuth();
  const logout = useLogout();

  return (
    <SafeAreaView className='flex-1 justify-center gap-4 bg-white px-6'>
      <AppText size='2xl' weight='bold' align='center'>
        Olá, {user?.name}
      </AppText>

      <Button isLoading={logout.isPending} onPress={() => logout.mutate()}>
        Sair
      </Button>
    </SafeAreaView>
  );
}
