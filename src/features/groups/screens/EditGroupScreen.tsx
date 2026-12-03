import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  View,
} from 'react-native';

import Toast from 'react-native-toast-message';

import { AppText, Button } from '@/shared/components';
import { AppLayout } from '@/shared/components/AppLayout';
import { ArrowLeftIcon } from 'lucide-react-native';
import colors from '@/styles/colors';

import { GroupForm } from '../components';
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
        <View className='gap-5 px-5 pb-8 pt-4'>
          <AppText weight='medium'>EDITAR GRUPO</AppText>
          <AppText color='muted'>Edite seu grupo</AppText>
          <GroupForm
            initialGroup={group}
            submitLabel='Editar'
            isSubmitting={updateGroup.isPending}
            errorMessage={updateGroup.error?.message}
            onSubmit={handleSubmit}
          />
        </View>
      </ScrollView>
    );
  }

  return (
    <AppLayout active='herd'>
      <KeyboardAvoidingView
        className='flex-1 bg-white'
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View className='flex-1'>
          <Pressable
            className='px-5 pt-3'
            accessibilityRole='button'
            accessibilityLabel='Voltar para grupo'
            onPress={goBack}
          >
            <ArrowLeftIcon size={20} color='#1B4332' />
          </Pressable>

          {renderContent()}
        </View>
      </KeyboardAvoidingView>
    </AppLayout>
  );
}
