import { useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, RefreshControl, ScrollView, View } from 'react-native';

import { useGroup } from '@/features/groups/hooks';
import { useLands } from '@/features/lands/hooks';
import { AppText, Button } from '@/shared/components';
import colors from '@/styles/colors';

import { LandSelectionCard, OccupationsLayout } from '../components';
import { useCurrentOccupationByGroup } from '../hooks';

export function MoveGroupScreen() {
  const router = useRouter();

  const { groupId } = useLocalSearchParams<{
    groupId: string;
  }>();

  function handleBack() {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace('/(privado)/(tabs)/grupos');
  }

  return (
    <OccupationsLayout title='Movimentar Grupo' onBack={handleBack}>
      {typeof groupId === 'string' && groupId ? (
        <MoveGroupContent groupId={groupId} />
      ) : (
        <View className='flex-1 items-center justify-center px-5'>
          <AppText align='center'>Grupo não informado.</AppText>
        </View>
      )}
    </OccupationsLayout>
  );
}

interface MoveGroupContentProps {
  groupId: string;
}

function MoveGroupContent({ groupId }: MoveGroupContentProps) {
  const router = useRouter();

  const groupQuery = useGroup(groupId);
  const landsQuery = useLands();
  const occupationQuery = useCurrentOccupationByGroup(groupId);

  const group = groupQuery.data;
  const lands = landsQuery.data ?? [];
  const currentOccupation = occupationQuery.data;

  const isLoading = groupQuery.isPending || landsQuery.isPending || occupationQuery.isPending;

  const isError = groupQuery.isError || landsQuery.isError || occupationQuery.isError;

  const isRefreshing =
    groupQuery.isRefetching || landsQuery.isRefetching || occupationQuery.isRefetching;

  function handleRefresh() {
    void Promise.all([groupQuery.refetch(), landsQuery.refetch(), occupationQuery.refetch()]);
  }

  function handleSelectLand(landId: string) {
    const land = lands.find((item) => item.id === landId);

    if (!land || land.status !== 'DISPONIVEL' || land.id === currentOccupation?.terrenoId) {
      return;
    }

    router.push({
      pathname: '/(privado)/ocupacoes/confirmar',
      params: {
        groupId,
        landId,
        source: 'group',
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

  if (isError || !group) {
    return (
      <View className='flex-1 justify-center gap-4 px-5'>
        <AppText color='error' align='center'>
          {groupQuery.error?.message ??
            landsQuery.error?.message ??
            occupationQuery.error?.message ??
            'Não foi possível carregar os dados.'}
        </AppText>

        <Button onPress={handleRefresh}>Tentar novamente</Button>
      </View>
    );
  }

  const hasAvailableLands = lands.some(
    (land) => land.status === 'DISPONIVEL' && land.id !== currentOccupation?.terrenoId,
  );

  return (
    <ScrollView
      className='flex-1'
      contentContainerClassName='px-5 py-4'
      refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />}
    >
      <View className='gap-1'>
        <AppText weight='medium' className='tracking-wide'>
          {group.nome.toUpperCase()}
        </AppText>

        <AppText size='sm' color='muted'>
          {group.quantidade} {group.quantidade === 1 ? 'animal' : 'animais'}
          {' · '}
          {currentOccupation
            ? `Atualmente em ${currentOccupation.terreno.nome}`
            : 'Sem terreno alocado'}
        </AppText>
      </View>

      <AppText color='muted' className='mb-4 mt-5'>
        Selecione o terreno de destino:
      </AppText>

      {lands.length === 0 ? (
        <AppText color='muted' align='center'>
          Nenhum terreno cadastrado.
        </AppText>
      ) : (
        <View className='gap-3'>
          {lands.map((land) => (
            <LandSelectionCard
              key={land.id}
              land={land}
              isCurrentLand={land.id === currentOccupation?.terrenoId}
              isSelected={false}
              onPress={() => handleSelectLand(land.id)}
            />
          ))}
        </View>
      )}

      {lands.length > 0 && !hasAvailableLands && (
        <AppText size='sm' color='muted' align='center' className='mt-5'>
          Nenhum terreno disponível para movimentação.
        </AppText>
      )}
    </ScrollView>
  );
}
