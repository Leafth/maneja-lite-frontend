import { PlusIcon, type LucideIcon } from 'lucide-react-native';
import { View } from 'react-native';

import colors from '@/styles/colors';

import { Button } from './Button';

const SIZE = 48;

interface IFloatingActionButtonProps {
  accessibilityLabel: string;
  onPress: () => void;
  /** Padrão: PlusIcon. */
  icon?: LucideIcon;
}

/**
 * Botão de ação principal da tela, fixo no canto inferior direito.
 * Centraliza a posição para que fique no mesmo lugar em todos os módulos.
 * O pai deve ocupar a área de conteúdo (ex.: o conteúdo do AppLayout).
 */
export function FloatingActionButton({
  accessibilityLabel,
  onPress,
  icon: Icon = PlusIcon,
}: IFloatingActionButtonProps) {
  return (
    <View className='absolute bottom-8 right-6' style={{ width: SIZE, height: SIZE }}>
      <Button
        size='icon'
        style={{ width: SIZE, height: SIZE }}
        accessibilityLabel={accessibilityLabel}
        onPress={onPress}
      >
        <Icon size={24} color={colors.white} />
      </Button>
    </View>
  );
}
