import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, ScrollView, View } from 'react-native';

import { useGroups } from '@/features/groups/hooks';
import { useLands } from '@/features/lands/hooks';
import { AppText, Button } from '@/shared/components';

import { GroupSelector, OccupationsLayout } from '../components';

export function AllocateGroupScreen() {
  const router = useRouter();

  const { landId } = useLocalSearchParams<{
    landId: string;
  }>();

  function handleBack() {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace('/(privado)/terrenos');
  }

  return (
    <OccupationsLayout title='Alocar Grupo' onBack={handleBack}>
      {typeof landId === 'string' && landId ? (
        <AllocateGroupContent landId={landId} />
      ) : (
        <View className='flex-1 items-center justify-center px-6'>
          <AppText align='center'>Terreno não informado.</AppText>
        </View>
      )}
    </OccupationsLayout>
  );
}

interface AllocateGroupContentProps {
  landId: string;
}

function AllocateGroupContent({ landId }: AllocateGroupContentProps) {
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);

  const groupsQuery = useGroups();
  const landsQuery = useLands();

  const groups = groupsQuery.data ?? [];

  const land = landsQuery.data?.find((item) => item.id === landId);

  const selectedGroup = groups.find((group) => group.id === selectedGroupId);

  const isLoading = groupsQuery.isPending || landsQuery.isPending;

  const isError = groupsQuery.isError || landsQuery.isError;

  function handleRetry() {
    void Promise.all([groupsQuery.refetch(), landsQuery.refetch()]);
  }

  if (isError) {
    return (
      <View className='flex-1 justify-center gap-4 bg-white px-6'>
        <AppText weight='bold' align='center'>
          Não foi possível carregar os dados
        </AppText>

        <AppText color='muted' align='center'>
          Verifique sua conexão e tente novamente.
        </AppText>

        <Button onPress={handleRetry}>Tentar novamente</Button>
      </View>
    );
  }

  if (isLoading) {
    return (
      <View className='flex-1 items-center justify-center bg-white'>
        <ActivityIndicator />
      </View>
    );
  }

  if (!land) {
    return (
      <View className='flex-1 justify-center bg-white px-6'>
        <AppText align='center'>Terreno não encontrado.</AppText>
      </View>
    );
  }

  if (land.status !== 'DISPONIVEL') {
    return (
      <View className='flex-1 justify-center gap-2 bg-white px-6'>
        <AppText weight='bold' align='center'>
          Terreno indisponível
        </AppText>

        <AppText color='muted' align='center'>
          Este terreno não está disponível para receber grupos.
        </AppText>
      </View>
    );
  }

  return (
    <ScrollView
      className='flex-1 bg-white'
      contentContainerClassName='gap-6 p-5'
      keyboardShouldPersistTaps='handled'
    >
      <View className='gap-2'>
        <AppText size='xl' weight='bold'>
          ALOCAR GRUPO
        </AppText>

        <AppText color='muted'>Selecione o grupo que deseja alocar no terreno:</AppText>

        <AppText weight='bold'>{land.nome}</AppText>
      </View>

      {groups.length === 0 ? (
        <AppText color='muted' align='center'>
          Nenhum grupo cadastrado.
        </AppText>
      ) : (
        <GroupSelector groups={groups} value={selectedGroupId} onChange={setSelectedGroupId} />
      )}

      {selectedGroup && <AppText color='muted'>Grupo selecionado: {selectedGroup.nome}</AppText>}
    </ScrollView>
  );
}
