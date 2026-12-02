import type { PropsWithChildren } from 'react';
import { useRouter } from 'expo-router';
import { ArrowLeftIcon } from 'lucide-react-native';
import { Pressable } from 'react-native';
import { AppLayout } from '@/shared/components/AppLayout';

export function LandsLayout({
  children,
  back,
  onBack,
}: PropsWithChildren<{ back?: boolean; onBack?: () => void }>) {
  const router = useRouter();
  return (
    <AppLayout active='terrains'>
      {back && (
        <Pressable
          className='px-5 pt-3'
          accessibilityRole='button'
          accessibilityLabel='Voltar para terrenos'
          onPress={onBack ?? (() => router.replace('/(privado)/terrenos'))}
        >
          <ArrowLeftIcon size={20} color='#1B4332' />
        </Pressable>
      )}
      {children}
    </AppLayout>
  );
}
