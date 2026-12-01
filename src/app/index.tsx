import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Index() {
  return (
    <SafeAreaView className='flex-1'>
      <View className='flex-1 items-center justify-center px-6'>
        <Text className='font-sans-bold text-3xl'>Maneja Lite</Text>
      </View>
    </SafeAreaView>
  );
}
