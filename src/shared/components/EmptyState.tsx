import type { ReactNode } from 'react';
import { View } from 'react-native';

import { AppText } from './AppText';

interface IEmptyStateProps {
  title: string;
  description?: string;
  /** Ilustração ou ícone exibido acima do texto. */
  illustration?: ReactNode;
  /** Ação principal, ex.: um Button para cadastrar o primeiro item. */
  action?: ReactNode;
}

/** Estado de lista ou conteúdo vazio. Pode ser usado como `ListEmptyComponent`. */
export function EmptyState({ title, description, illustration, action }: IEmptyStateProps) {
  return (
    <View className='flex-1 items-center justify-center gap-4 px-6 py-10'>
      {illustration}

      <View className='items-center gap-1'>
        <AppText weight='semiBold' align='center'>
          {title}
        </AppText>
        {description && (
          <AppText color='muted' align='center'>
            {description}
          </AppText>
        )}
      </View>

      {action}
    </View>
  );
}
