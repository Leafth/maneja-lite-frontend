import { Tabs } from 'expo-router';

import { BottomNavigation } from '@/shared/components/BottomNavigation';

export const unstable_settings = {
  initialRouteName: 'dashboard',
};

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <BottomNavigation {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name='dashboard' options={{ title: 'Início' }} />
      <Tabs.Screen name='grupos' options={{ title: 'Rebanho' }} />
      <Tabs.Screen name='terrenos' options={{ title: 'Terrenos' }} />
    </Tabs>
  );
}
