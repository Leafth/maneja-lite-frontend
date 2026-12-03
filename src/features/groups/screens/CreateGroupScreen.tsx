import { useRouter } from 'expo-router';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';

import Toast from 'react-native-toast-message';
import { AppLayout } from '@/shared/components/AppLayout';

import { GroupForm, ScreenHeader } from '../components';
import { useCreateGroup } from '../hooks';
import type { GroupPayload } from '../types';

export function CreateGroupScreen() {
  const router = useRouter();
  const createGroup = useCreateGroup();

  function goBack() {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace('/(privado)/grupos');
  }

  async function handleSubmit(payload: GroupPayload) {
    await createGroup.mutateAsync(payload);

    goBack();

    Toast.show({
      type: 'success',
      text1: 'Grupo cadastrado',
      text2: `${payload.nome} foi adicionado ao rebanho.`,
    });
  }

  return (
    <AppLayout active='herd'>
      <KeyboardAvoidingView
        className='flex-1 bg-white'
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View className='flex-1'>
          <ScreenHeader title='Novo grupo' onBack={goBack} />

          <ScrollView keyboardShouldPersistTaps='handled' contentContainerClassName='flex-grow'>
            <View className='px-6 pt-4'>
              <GroupForm
                submitLabel='Cadastrar'
                isSubmitting={createGroup.isPending}
                errorMessage={createGroup.error?.message}
                onSubmit={handleSubmit}
              />
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </AppLayout>
  );
}
