import { Stack } from 'expo-router';

import colors from '@/styles/colors';

export default function PublicLayout() {
  return (
    <Stack
      screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.white } }}
    />
  );
}
