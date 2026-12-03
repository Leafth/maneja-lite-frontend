import { useLocalSearchParams, useRouter } from 'expo-router';
import { useRef } from 'react';
import { ActivityIndicator, ScrollView, View } from 'react-native';
import Toast from 'react-native-toast-message';

import { useGroup } from '@/features/groups/hooks';
import { useLand } from '@/features/lands/hooks';
import { AppText, Button } from '@/shared/components';
import colors from '@/styles/colors';

import { MovementSummary, OccupationsLayout } from '../components';
import { useCreateOccupation, useCurrentOccupationByGroup } from '../hooks';
import { occupationSchema } from '../schemas';
import type { OccupationFormData } from '../schemas';

export function ConfirmMovementScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const createOccupation = useCreateOccupation();
  const submittingRef = useRef(false);

  const result = occupationSchema.safeParse(params);

  function handleBack() {
    if (submittingRef.current) {
      return;
    }

    if (router.canGoBack()) {
      router.back();
      return;
    }

    if (result.success && result.data.source === 'land') {
      router.replace('/(privado)/(tabs)/terrenos');
      return;
    }

    router.replace('/(privado)/(tabs)/grupos');
  }

  async function handleConfirm() {
    if (!result.success || submittingRef.current) {
      return;
    }

    const { groupId, landId, source } = result.data;

    submittingRef.current = true;

    try {
      await createOccupation.mutateAsync({
        grupoId: groupId,
        terrenoId: landId,
      });
    } catch {
      submittingRef.current = false;
      return;
    }

    submittingRef.current = false;

    if (source === 'land') {
      router.dismissTo({
        pathname: '/(privado)/(tabs)/terrenos/[id]',
        params: { id: landId },
      });
    } else {
      router.dismissTo({
        pathname: '/(privado)/(tabs)/grupos/[id]',
        params: { id: groupId },
      });
    }

    Toast.show({
      type: 'success',
      text1: 'Movimentação registrada!',
      position: 'bottom',
      bottomOffset: 85,
    });
  }

  return (
    <OccupationsLayout title='Movimentar Grupo' onBack={handleBack}>
      {result.success ? (
        <ConfirmMovementContent
          {...result.data}
          onCancel={handleBack}
          onConfirm={() => void handleConfirm()}
          isSubmitting={createOccupation.isPending}
          submissionError={createOccupation.error?.message}
        />
      ) : (
        <View className='flex-1 justify-center gap-4 px-5'>
          <AppText color='error' align='center'>
            Dados da movimentação inválidos.
          </AppText>

          <Button onPress={handleBack}>Voltar</Button>
        </View>
      )}
    </OccupationsLayout>
  );
}

interface ConfirmMovementContentProps extends OccupationFormData {
  onCancel: () => void;
  onConfirm: () => void;
  isSubmitting: boolean;
  submissionError?: string;
}

function ConfirmMovementContent({
  groupId,
  landId,
  onCancel,
  onConfirm,
  isSubmitting,
  submissionError,
}: ConfirmMovementContentProps) {
  const groupQuery = useGroup(groupId);
  const landQuery = useLand(landId);
  const occupationQuery = useCurrentOccupationByGroup(groupId);

  const group = groupQuery.data;
  const destination = landQuery.data;
  const origin = occupationQuery.data?.terreno ?? null;

  const isLoading = groupQuery.isPending || landQuery.isPending || occupationQuery.isPending;

  const isError = groupQuery.isError || landQuery.isError || occupationQuery.isError;

  function handleRetry() {
    void Promise.all([groupQuery.refetch(), landQuery.refetch(), occupationQuery.refetch()]);
  }

  if (isLoading) {
    return (
      <View className='flex-1 items-center justify-center'>
        <ActivityIndicator color={colors.forestGreen[400]} />
      </View>
    );
  }

  if (isError || !group || !destination) {
    return (
      <View className='flex-1 justify-center gap-4 px-5'>
        <AppText color='error' align='center'>
          {groupQuery.error?.message ??
            landQuery.error?.message ??
            occupationQuery.error?.message ??
            'Não foi possível carregar a movimentação.'}
        </AppText>

        <Button onPress={handleRetry} disabled={isSubmitting}>
          Tentar novamente
        </Button>
      </View>
    );
  }

  if (!isSubmitting && (destination.status !== 'DISPONIVEL' || origin?.id === destination.id)) {
    return (
      <View className='flex-1 justify-center gap-4 px-5'>
        <AppText weight='medium' align='center'>
          Terreno indisponível
        </AppText>

        <AppText color='muted' align='center'>
          Selecione outro terreno para realizar a movimentação.
        </AppText>

        <Button onPress={onCancel}>Voltar</Button>
      </View>
    );
  }

  return (
    <ScrollView className='flex-1' contentContainerClassName='px-5 py-4'>
      <View className='gap-1'>
        <AppText weight='medium' className='tracking-wide'>
          CONFIRMAR MOVIMENTAÇÃO
        </AppText>

        <AppText size='sm' color='muted'>
          {group.quantidade} {group.quantidade === 1 ? 'animal' : 'animais'}
          {' · '}
          {origin ? `Atualmente em ${origin.nome}` : 'Sem terreno alocado'}
        </AppText>
      </View>

      <View className='mt-4'>
        <MovementSummary group={group} origin={origin} destination={destination} />
      </View>

      <View className='mt-8 gap-4'>
        {submissionError && (
          <AppText color='error' size='sm' align='center'>
            {submissionError}
          </AppText>
        )}

        <Button variant='success' className='h-[52px]' disabled={isSubmitting} onPress={onConfirm}>
          {isSubmitting ? 'Registrando movimentação...' : 'Confirmar Movimentação'}
        </Button>

        <Button variant='secondary' className='h-[52px]' disabled={isSubmitting} onPress={onCancel}>
          Cancelar
        </Button>
      </View>
    </ScrollView>
  );
}
