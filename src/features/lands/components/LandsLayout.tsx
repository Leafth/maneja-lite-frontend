import type { PropsWithChildren } from 'react';
import { ArrowLeftIcon } from 'lucide-react-native';
import { Pressable } from 'react-native';
import { AppLayout } from '@/shared/components/AppLayout';
import { useGoBack } from '@/shared/hooks';

export function LandsLayout({
  children,
  back,
  onBack,
}: PropsWithChildren<{ back?: boolean; onBack?: () => void }>) {
  const goBack = useGoBack('/(privado)/(tabs)/terrenos');
  return (
    <AppLayout>
      {back && (
        <Pressable
          className='px-5 pt-3'
          accessibilityRole='button'
          accessibilityLabel='Voltar para terrenos'
          onPress={onBack ?? goBack}
        >
          <ArrowLeftIcon size={20} color='#1B4332' />
        </Pressable>
      )}
      {children}
    </AppLayout>
  );
}
