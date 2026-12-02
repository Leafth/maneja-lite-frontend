import { View } from 'react-native';

import { useAuth } from '@/features/auth';
import { AppText } from '@/shared/components';
import { AppLayout } from '@/shared/components/AppLayout';

export default function DashboardRoute() {
  const { user } = useAuth();

  return (
    <AppLayout active='home'>
      <View className='flex-1 items-center justify-center gap-2 px-6'>
        <AppText size='3xl' weight='bold' align='center'>
          Bem-vindo, {user?.name}!
        </AppText>

        <AppText color='muted' align='center'>
          Você está conectado ao Maneja Lite.
        </AppText>
      </View>
    </AppLayout>
  );
}
