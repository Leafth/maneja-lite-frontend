import { useLocalSearchParams, useRouter } from 'expo-router';
import { PencilIcon, Trash2Icon } from 'lucide-react-native';
import { ActivityIndicator, Alert, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';

import { AppText, Button } from '@/shared/components';
import colors from '@/styles/colors';

import { ScreenHeader } from '../components';
import { useDeleteGroup, useGroup } from '../hooks';

export function GroupDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const { data: group, isLoading, isError, error, refetch } = useGroup(id);
  const deleteGroup = useDeleteGroup();

  function goBack() {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace('/(privado)/grupos');
  }

  function goToEdit() {
    router.push({ pathname: '/(privado)/grupos/[id]/editar', params: { id } });
  }

  async function handleDelete() {
    try {
      await deleteGroup.mutateAsync(id);

      router.replace('/(privado)/grupos');

      Toast.show({
        type: 'success',
        text1: 'Grupo excluído',
      });
    } catch (deleteError) {
      Toast.show({
        type: 'error',
        text1: 'Não foi possível excluir o grupo',
        text2: deleteError instanceof Error ? deleteError.message : undefined,
      });
    }
  }

  function confirmDelete() {
    Alert.alert('Excluir grupo', `Tem certeza que deseja excluir "${group?.nome}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: () => void handleDelete() },
    ]);
  }

  if (isLoading) {
    return (
      <SafeAreaView className='flex-1 items-center justify-center bg-white'>
        <ActivityIndicator color={colors.forestGreen[400]} />
      </SafeAreaView>
    );
  }

  if (isError || !group) {
    return (
      <SafeAreaView className='flex-1 bg-white'>
        <ScreenHeader title='Grupo' onBack={goBack} />

        <View className='flex-1 items-center justify-center gap-4 px-6'>
          <AppText align='center' color='error'>
            {error?.message ?? 'Não foi possível carregar o grupo.'}
          </AppText>

          <Button variant='secondary' onPress={() => void refetch()}>
            Tentar novamente
          </Button>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className='flex-1 bg-white'>
      <ScreenHeader
        title={group.nome}
        onBack={goBack}
        right={
          <Button variant='ghost' size='icon' accessibilityLabel='Editar grupo' onPress={goToEdit}>
            <PencilIcon size={20} color={colors.black[700]} />
          </Button>
        }
      />

      <View className='flex-1 gap-6 px-6 pt-4'>
        <View className='flex-row gap-3'>
          <View className='flex-1 gap-1 rounded-2xl border border-neutral-border p-4'>
            <AppText size='sm' color='muted'>
              Quantidade
            </AppText>
            <AppText size='xl' weight='semiBold'>
              {group.quantidade} {group.quantidade === 1 ? 'cabeça' : 'cabeças'}
            </AppText>
          </View>

          <View className='flex-1 gap-1 rounded-2xl border border-neutral-border p-4'>
            <AppText size='sm' color='muted'>
              Cadastrado em
            </AppText>
            <AppText size='xl' weight='semiBold'>
              {new Date(group.createdAt).toLocaleDateString('pt-BR')}
            </AppText>
          </View>
        </View>
      </View>

      <View className='px-6 pb-6'>
        <Button
          variant='danger'
          leftIcon={Trash2Icon}
          isLoading={deleteGroup.isPending}
          disabled={deleteGroup.isPending}
          onPress={confirmDelete}
        >
          Excluir grupo
        </Button>
      </View>
    </SafeAreaView>
  );
}
