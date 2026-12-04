import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, RefreshControl, ScrollView, View } from 'react-native';

import { useGroups } from '@/features/groups/hooks';
import { useLand } from '@/features/lands/hooks';
import { AppText, Button } from '@/shared/components';
import colors from '@/styles/colors';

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

    router.replace('/(privado)/(tabs)/terrenos');
  }

  return (
    <OccupationsLayout title='Alocar Grupo' onBack={handleBack}>
      {typeof landId === 'string' && landId ? (
        <AllocateGroupContent landId={landId} />
      ) : (
        <View className='flex-1 items-center justify-center px-5'>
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
  const router = useRouter();

  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);

  const groupsQuery = useGroups();
  const landQuery = useLand(landId);

  const groups = groupsQuery.data ?? [];
  const land = landQuery.data;

  const selectedGroup = groups.find((group) => group.id === selectedGroupId);

  const isLoading = groupsQuery.isPending || landQuery.isPending;

  const isError = groupsQuery.isError || landQuery.isError;

  const isRefreshing = groupsQuery.isRefetching || landQuery.isRefetching;

  function handleRefresh() {
    void Promise.all([groupsQuery.refetch(), landQuery.refetch()]);
  }

  function handleAllocateGroup() {
    if (!selectedGroup || land?.status !== 'DISPONIVEL') {
      return;
    }

    router.push({
      pathname: '/(privado)/ocupacoes/confirmar',
      params: {
        groupId: selectedGroup.id,
        landId,
        source: 'land',
      },
    });
  }

  if (isLoading) {
    return (
      <View className='flex-1 items-center justify-center'>
        <ActivityIndicator color={colors.forestGreen[400]} />
      </View>
    );
  }

  if (isError || !land) {
    return (
      <View className='flex-1 justify-center gap-4 px-5'>
        <AppText color='error' align='center'>
          {landQuery.error?.message ??
            groupsQuery.error?.message ??
            'Não foi possível carregar os dados.'}
        </AppText>

        <Button onPress={handleRefresh}>Tentar novamente</Button>
      </View>
    );
  }

  if (land.status !== 'DISPONIVEL') {
    return (
      <View className='flex-1 justify-center gap-2 px-5'>
        <AppText weight='medium' align='center'>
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
      className='flex-1'
      contentContainerClassName='gap-5 px-5 py-6'
      keyboardShouldPersistTaps='handled'
      refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />}
    >
      <AppText color='muted'>Selecione o grupo para alocar em {land.nome}:</AppText>

      {groups.length === 0 ? (
        <AppText color='muted' align='center'>
          Nenhum grupo cadastrado.
        </AppText>
      ) : (
        <>
          <GroupSelector groups={groups} value={selectedGroupId} onChange={setSelectedGroupId} />

          <View className='mt-3'>
            <Button className='h-[52px]' disabled={!selectedGroup} onPress={handleAllocateGroup}>
              Alocar Grupo
            </Button>
          </View>
        </>
      )}
    </ScrollView>
  );
}
