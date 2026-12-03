import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, ScrollView, View } from 'react-native';

import { useGroup } from '@/features/groups/hooks';
import { useLands } from '@/features/lands/hooks';
import { AppText, Button } from '@/shared/components';

import { LandSelectionCard } from '../components';
import { useCurrentOccupationByGroup } from '../hooks';

export function MoveGroupScreen() {
  const { groupId } = useLocalSearchParams<{
    groupId: string;
  }>();

  if (typeof groupId !== 'string' || !groupId) {
    return (
      <View className='flex-1 items-center justify-center bg-white px-6'>
        <AppText align='center'>Grupo não informado.</AppText>
      </View>
    );
  }

  return <MoveGroupContent groupId={groupId} />;
}

interface MoveGroupContentProps {
  groupId: string;
}

function MoveGroupContent({ groupId }: MoveGroupContentProps) {
  const [selectedLandId, setSelectedLandId] = useState<string | null>(null);

  const groupQuery = useGroup(groupId);
  const landsQuery = useLands();
  const occupationQuery = useCurrentOccupationByGroup(groupId);

  const group = groupQuery.data;
  const lands = landsQuery.data ?? [];
  const currentOccupation = occupationQuery.data;

  const isLoading = groupQuery.isPending || landsQuery.isPending || occupationQuery.isPending;

  const isError = groupQuery.isError || landsQuery.isError || occupationQuery.isError;

  function handleRetry() {
    void Promise.all([groupQuery.refetch(), landsQuery.refetch(), occupationQuery.refetch()]);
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

  if (!group) {
    return (
      <View className='flex-1 justify-center bg-white px-6'>
        <AppText align='center'>Grupo não encontrado.</AppText>
      </View>
    );
  }

  const hasAvailableLands = lands.some(
    (land) => land.status === 'DISPONIVEL' && land.id !== currentOccupation?.terrenoId,
  );

  return (
    <ScrollView className='flex-1 bg-white' contentContainerClassName='gap-5 p-5'>
      <View className='gap-2'>
        <AppText size='xl' weight='bold'>
          {group.nome.toUpperCase()}
        </AppText>

        <AppText color='muted'>
          {group.quantidade} animais
          {' · '}
          {currentOccupation
            ? `Atualmente em ${currentOccupation.terreno.nome}`
            : 'Sem terreno alocado'}
        </AppText>
      </View>

      <AppText color='muted'>Selecione o terreno de destino:</AppText>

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
              isSelected={
                selectedLandId === land.id &&
                land.status === 'DISPONIVEL' &&
                land.id !== currentOccupation?.terrenoId
              }
              onPress={() => setSelectedLandId(land.id)}
            />
          ))}
        </View>
      )}

      {lands.length > 0 && !hasAvailableLands && (
        <AppText color='muted' align='center'>
          Nenhum terreno disponível para movimentação.
        </AppText>
      )}
    </ScrollView>
  );
}
