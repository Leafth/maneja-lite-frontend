import { useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import Toast from 'react-native-toast-message';
import { AppText, Button } from '@/shared/components';
import { LandForm, LandsLayout } from '../components';
import { useLand, useUpdateLand } from '../hooks';
import type { LandPayload } from '../types';

export function EditLandScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const land = useLand(id);
  const update = useUpdateLand(id);
  async function handleSubmit(payload: LandPayload) {
    await update.mutateAsync(payload);
    router.replace({ pathname: '/(privado)/terrenos/[id]', params: { id } });
    Toast.show({
      type: 'success',
      text1: 'Terreno atualizado',
      position: 'bottom',
      bottomOffset: 85,
    });
  }
  return (
    <LandsLayout
      back
      onBack={() => router.replace({ pathname: '/(privado)/terrenos/[id]', params: { id } })}
    >
      <KeyboardAvoidingView
        className='flex-1'
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {land.isPending ? (
          <View className='flex-1 items-center justify-center'>
            <ActivityIndicator color='#529E77' />
          </View>
        ) : land.isError || !land.data ? (
          <View className='flex-1 justify-center gap-4 px-5'>
            <AppText color='error'>{land.error?.message ?? 'Terreno não encontrado.'}</AppText>
            <Button onPress={() => void land.refetch()}>Tentar novamente</Button>
          </View>
        ) : (
          <ScrollView
            keyboardShouldPersistTaps='handled'
            contentContainerClassName='gap-5 px-5 pb-8 pt-4'
          >
            <AppText weight='medium'>EDITAR TERRENO</AppText>
            <AppText color='muted'>Edite seu terreno</AppText>
            <LandForm
              key={id}
              initialValues={land.data}
              submitLabel='Editar'
              errorMessage={update.error?.message}
              onSubmit={handleSubmit}
            />
          </ScrollView>
        )}
      </KeyboardAvoidingView>
    </LandsLayout>
  );
}
