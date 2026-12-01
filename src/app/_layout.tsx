import '../../global.css';

import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { AppProviders } from '@/shared/providers';

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    'HostGrotesk-Light': require('../../assets/fonts/HostGrotesk-Light.ttf'),
    'HostGrotesk-Regular': require('../../assets/fonts/HostGrotesk-Regular.ttf'),
    'HostGrotesk-Medium': require('../../assets/fonts/HostGrotesk-Medium.ttf'),
    'HostGrotesk-SemiBold': require('../../assets/fonts/HostGrotesk-SemiBold.ttf'),
    'HostGrotesk-Bold': require('../../assets/fonts/HostGrotesk-Bold.ttf'),
  });

  if (fontError) {
    throw fontError;
  }

  if (!fontsLoaded) {
    return null;
  }

  return (
    <AppProviders>
      <StatusBar style='dark' />

      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
    </AppProviders>
  );
}
