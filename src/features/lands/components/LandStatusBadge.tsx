import { View } from 'react-native';

import { AppText } from '@/shared/components';
import colors from '@/styles/colors';

import type { LandStatus } from '../types';

const STATUS: Record<LandStatus, { label: string; bg: string; color: string }> = {
  DISPONIVEL: {
    label: 'Disponível',
    bg: colors.support.success.bg,
    color: colors.support.success.text,
  },
  OCUPADO: {
    label: 'Ocupado',
    bg: colors.support.danger.bg,
    color: colors.support.danger.text,
  },
  EM_DESCANSO: {
    label: 'Em Descanso',
    bg: colors.support.warning.bg,
    color: colors.support.warning.text,
  },
};

interface LandStatusBadgeProps {
  status: LandStatus;
  muted?: boolean;
  label?: string;
}

export function LandStatusBadge({ status, muted = false, label }: LandStatusBadgeProps) {
  const value = STATUS[status];

  return (
    <View
      className='self-start rounded-full px-2 py-1'
      style={{
        backgroundColor: muted ? colors.gray[500] : value.bg,
      }}
    >
      <AppText
        size='xs'
        style={{
          color: muted ? colors.gray[700] : value.color,
        }}
      >
        {label ?? value.label}
      </AppText>
    </View>
  );
}
