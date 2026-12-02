import { useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';

import { AppText, Button } from '@/shared/components';
import colors from '@/styles/colors';

import { GroupForm, ScreenHeader } from '../components';
import { useGroup, useUpdateGroup } from '../hooks';
import type { GroupPayload } from '../types';

export function EditGroupScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const { data: group, isLoading, isError, error, refetch } = useGroup(id);
  const updateGroup = useUpdateGroup(id);

  function goBack() {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace({ pathname: '/(privado)/grupos/[id]', params: { id } });
  }

  async function handleSubmit(payload: GroupPayload) {
    await updateGroup.mutateAsync(payload);

    goBack();

    Toast.show({
      type: 'success',
      text1: 'Grupo atualizado',
    });
  }

  function renderContent() {
    if (isLoading) {
      return (
        <View className='flex-1 items-center justify-center'>
          <ActivityIndicator color={colors.forestGreen[400]} />
        </View>
      );
    }

    if (isError || !group) {
      return (
        <View className='flex-1 items-center justify-center gap-4 px-6'>
          <AppText align='center' color='error'>
            {error?.message ?? 'Não foi possível carregar o grupo.'}
          </AppText>

          <Button variant='secondary' onPress={() => void refetch()}>
            Tentar novamente
          </Button>
        </View>
      );
    }

    return (
      <ScrollView keyboardShouldPersistTaps='handled' contentContainerClassName='flex-grow'>
        <View className='px-6 pt-4'>
          <GroupForm
            initialGroup={group}
            submitLabel='Salvar alterações'
            isSubmitting={updateGroup.isPending}
            errorMessage={updateGroup.error?.message}
            onSubmit={handleSubmit}
          />
        </View>
      </ScrollView>
    );
  }

  return (
    <KeyboardAvoidingView
      className='flex-1 bg-white'
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <SafeAreaView className='flex-1'>
        <ScreenHeader title='Editar grupo' onBack={goBack} />

        {renderContent()}
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}
