import type { ReactNode } from 'react';
import { View } from 'react-native';

import { AppText, SectionTitle } from '@/shared/components';

interface IHomeSectionProps {
  title: string;
  description?: string;
  children: ReactNode;
}

/** Seção da home: título, descrição opcional e conteúdo. O conteúdo define o próprio recuo lateral. */
export function HomeSection({ title, description, children }: IHomeSectionProps) {
  return (
    <View className='gap-4 py-5'>
      <View className='gap-1 px-5'>
        <SectionTitle>{title}</SectionTitle>
        {description && (
          <AppText size='sm' color='muted'>
            {description}
          </AppText>
        )}
      </View>
      {children}
    </View>
  );
}
