import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import Toast from 'react-native-toast-message';
import { AppText } from '@/shared/components';
import { useGoBack } from '@/shared/hooks';
import { LandForm, LandsLayout } from '../components';
import { useCreateLand } from '../hooks';
import type { LandPayload } from '../types';

export function CreateLandScreen() {
  const goBack = useGoBack('/(privado)/(tabs)/terrenos');
  const createLand = useCreateLand();
  async function handleSubmit(payload: LandPayload) {
    await createLand.mutateAsync(payload);
    goBack();
    Toast.show({
      type: 'success',
      text1: 'Terreno Cadastrado',
      position: 'bottom',
      bottomOffset: 85,
    });
  }
  return (
    <LandsLayout back>
      <KeyboardAvoidingView
        className='flex-1'
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          keyboardShouldPersistTaps='handled'
          contentContainerClassName='gap-5 px-5 pb-8 pt-4'
        >
          <AppText weight='medium'>NOVO TERRENO</AppText>
          <AppText color='muted'>Adicione um novo terreno</AppText>
          <LandForm
            submitLabel='Cadastrar'
            errorMessage={createLand.error?.message}
            onSubmit={handleSubmit}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </LandsLayout>
  );
}
