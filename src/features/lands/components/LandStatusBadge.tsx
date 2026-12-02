import { View } from 'react-native';
import { AppText } from '@/shared/components';
import type { LandStatus } from '../types';

const STATUS: Record<LandStatus, { label: string; bg: string; color: string }> = {
  DISPONIVEL: { label: 'Disponível', bg: '#E8F5E9', color: '#1E6838' },
  OCUPADO: { label: 'Ocupado', bg: '#FEECEC', color: '#9E1C1C' },
  EM_DESCANSO: { label: 'Em Descanso', bg: '#FEF6E7', color: '#8A5D00' },
};

export function LandStatusBadge({ status }: { status: LandStatus }) {
  const value = STATUS[status];
  return (
    <View className='self-start rounded-full px-2 py-1' style={{ backgroundColor: value.bg }}>
      <AppText size='xs' style={{ color: value.color }}>
        {value.label}
      </AppText>
    </View>
  );
}
