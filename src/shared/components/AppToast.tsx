import { CheckCircle, CircleAlert, X } from 'lucide-react-native';
import { TouchableOpacity, View } from 'react-native';
import Toast, { type ToastConfig } from 'react-native-toast-message';

import { AppText } from './AppText';

const toastConfig: ToastConfig = {
  success: ({ text1, text2 }) => (
    <View className='w-[92%] flex-row items-start gap-3 rounded-xl border border-forestGreen-200 bg-white p-4 shadow-md'>
      <CheckCircle size={24} color='#2D6A4F' />

      <View className='flex-1 gap-1'>
        <AppText weight='semiBold' color='forest'>
          {text1}
        </AppText>

        {text2 && (
          <AppText size='sm' color='muted'>
            {text2}
          </AppText>
        )}
      </View>

      <TouchableOpacity onPress={() => Toast.hide()}>
        <X size={18} color='#71717a' />
      </TouchableOpacity>
    </View>
  ),

  error: ({ text1, text2 }) => (
    <View className='w-[92%] flex-row items-start gap-3 rounded-xl border border-gray-400 bg-white p-4 shadow-md'>
      <CircleAlert size={24} color='#DC2626' />

      <View className='flex-1 gap-1'>
        <AppText weight='semiBold' color='error'>
          {text1}
        </AppText>

        {text2 && (
          <AppText size='sm' color='muted'>
            {text2}
          </AppText>
        )}
      </View>

      <TouchableOpacity onPress={() => Toast.hide()}>
        <X size={18} color='#71717a' />
      </TouchableOpacity>
    </View>
  ),
};

export function AppToast() {
  return <Toast config={toastConfig} position='top' visibilityTime={4000} topOffset={60} />;
}
