import '../../global.css';

import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View } from 'react-native';

import { useAuth } from '@/features/auth';
import { AppProviders } from '@/shared/providers';

function RootNavigator() {
  const { isAuthenticated, isInitializing, hasSessionError } = useAuth();

  if (isInitializing) {
    return (
      <View className='flex-1 items-center justify-center bg-white'>
        <ActivityIndicator size='large' color='#1B4332' />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name='index' />

      <Stack.Protected guard={!isAuthenticated && !hasSessionError}>
        <Stack.Screen name='(publico)' />
      </Stack.Protected>

      <Stack.Protected guard={isAuthenticated}>
        <Stack.Screen name='(privado)' />
      </Stack.Protected>
    </Stack>
  );
}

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
      <RootNavigator />
    </AppProviders>
  );
}
