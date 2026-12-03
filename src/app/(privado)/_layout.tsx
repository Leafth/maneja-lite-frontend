import { Stack } from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

// Módulos da bottom bar ficam em (tabs); fluxos que cobrem a tela inteira,
// como as ocupações, são empilhados acima das abas e ocultam a navegação.
export default function PrivateLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name='(tabs)' />
    </Stack>
  );
}
