import { ChevronLeftIcon } from 'lucide-react-native';
import { View } from 'react-native';

import { AppText, Button } from '@/shared/components';
import colors from '@/styles/colors';

interface ScreenHeaderProps {
  title: string;
  onBack: () => void;
  right?: React.ReactNode;
}

export function ScreenHeader({ title, onBack, right }: ScreenHeaderProps) {
  return (
    <View className='flex-row items-center gap-2 px-2 py-1'>
      <Button variant='ghost' size='icon' accessibilityLabel='Voltar' onPress={onBack}>
        <ChevronLeftIcon size={20} color={colors.black[700]} />
      </Button>

      <AppText size='lg' weight='semiBold' className='flex-1' numberOfLines={1}>
        {title}
      </AppText>

      {right}
    </View>
  );
}
