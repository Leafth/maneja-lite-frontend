import { useState } from 'react';
import { Alert, Modal, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TargetIcon } from 'lucide-react-native';

import { useAuth, useLogout } from '@/features/auth';
import { AppText } from '@/shared/components/AppText';
import { ProfileMenu } from './ProfileMenu';

export type HeaderVariant = 'default' | 'greeting';

interface IHeaderProps {
  /** `greeting` exibe a saudação com o nome do usuário no lugar da marca. */
  variant?: HeaderVariant;
}

export function Header({ variant = 'default' }: IHeaderProps) {
  const { user } = useAuth();
  const logout = useLogout();
  const { top } = useSafeAreaInsets();
  const [isOpen, setIsOpen] = useState(false);
  const initials =
    user?.name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase() || 'ML';
  const firstName = user?.name?.trim().split(/\s+/)[0] ?? '';

  function handleLogout() {
    setIsOpen(false);
    Alert.alert('Sair da conta', 'Deseja realmente encerrar sua sessão?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sair',
        style: 'destructive',
        onPress: () =>
          logout.mutate(undefined, {
            onError: () => Alert.alert('Erro', 'Não foi possível concluir a saída da conta.'),
          }),
      },
    ]);
  }

  return (
    <View className='h-20 flex-row items-center justify-between gap-3 px-5'>
      <Pressable
        style={{ width: 48, height: 48 }}
        className='items-center justify-center rounded-full bg-[#588b68]'
        onPress={() => setIsOpen(true)}
        disabled={logout.isPending}
        accessibilityRole='button'
        accessibilityLabel='Abrir menu do perfil'
        accessibilityState={{ expanded: isOpen, busy: logout.isPending }}
      >
        <AppText color='white' size='sm'>
          {initials}
        </AppText>
      </Pressable>
      {variant === 'greeting' ? (
        <View className='flex-1 gap-0.5'>
          <AppText size='sm' color='muted' className='leading-[20px]'>
            Olá, 👋
          </AppText>
          <AppText weight='semiBold' className='leading-[24px]' numberOfLines={1}>
            {firstName}
          </AppText>
        </View>
      ) : (
        <View className='flex-row items-center gap-2'>
          <TargetIcon size={16} color='#111a15' />
          <AppText size='sm'>Maneja Lite</AppText>
        </View>
      )}
      <Modal
        visible={isOpen}
        transparent
        animationType='fade'
        onRequestClose={() => setIsOpen(false)}
      >
        <View className='flex-1'>
          <Pressable
            className='absolute inset-0'
            onPress={() => setIsOpen(false)}
            accessibilityRole='button'
            accessibilityLabel='Fechar menu do perfil'
          />
          <View className='absolute left-5' style={{ top: top + 72 }}>
            <ProfileMenu onLogout={handleLogout} isLoggingOut={logout.isPending} />
          </View>
        </View>
      </Modal>
    </View>
  );
}
