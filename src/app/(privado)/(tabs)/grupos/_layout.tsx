import { Stack } from 'expo-router';

// Garante que a listagem do módulo fique na base da pilha, inclusive ao abrir
// uma rota interna diretamente (deep link), para que o "voltar" funcione.
export const unstable_settings = {
  initialRouteName: 'index',
};

export default function GroupsLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
