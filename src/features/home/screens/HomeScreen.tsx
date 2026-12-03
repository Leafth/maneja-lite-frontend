import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { RefreshControl, ScrollView, View } from 'react-native';

import { ErrorState, LoadingState, StatCard } from '@/shared/components';
import { AppLayout } from '@/shared/components/AppLayout';
import { useRefreshOnFocus } from '@/shared/hooks';
import colors from '@/styles/colors';

import { HomeSection } from '../components';
import { useCurrentLandOccupations, useLandStatusCount, useSummary } from '../hooks';
import { describeAvailableLands, describeLandsInUse, describeRestingLands } from '../utils';

export function HomeScreen() {
  const router = useRouter();
  const summary = useSummary();
  const lands = useLandStatusCount();
  const occupations = useCurrentLandOccupations(lands.data);
  const [isPullRefreshing, setIsPullRefreshing] = useState(false);
  // Referência para os cálculos de dias; atualizada ao focar a aba e ao puxar para atualizar.
  const [now, setNow] = useState(() => Date.now());

  useFocusEffect(
    useCallback(() => {
      setNow(Date.now());
    }, []),
  );
  useRefreshOnFocus(occupations.refetch);

  // Controlado localmente para que o indicador apareça só no gesto de puxar,
  // e não nas atualizações automáticas (foco da aba e polling de terrenos).
  async function handleRefresh() {
    setIsPullRefreshing(true);
    setNow(Date.now());
    try {
      await Promise.all([summary.refetch(), lands.refetch(), occupations.refetch()]);
    } finally {
      setIsPullRefreshing(false);
    }
  }

  function openHerd() {
    router.navigate('/(privado)/(tabs)/grupos');
  }

  function openLands() {
    router.navigate('/(privado)/(tabs)/terrenos');
  }

  function renderContent() {
    if (summary.isPending || lands.isPending) {
      return <LoadingState />;
    }

    if (summary.isError || lands.isError) {
      return (
        <ErrorState
          title='Não foi possível carregar o resumo'
          message={summary.error?.message ?? lands.error?.message ?? 'Tente novamente.'}
          isRetrying={summary.isRefetching || lands.isRefetching}
          onRetry={() => void handleRefresh()}
        />
      );
    }

    const { grupos, animais, terrenos } = summary.data;
    const { counts } = lands;
    const availableLands = describeAvailableLands(lands.data);

    return (
      <ScrollView
        contentContainerClassName='pb-5'
        refreshControl={
          <RefreshControl
            refreshing={isPullRefreshing}
            onRefresh={() => void handleRefresh()}
            colors={[colors.forestGreen[400]]}
            tintColor={colors.forestGreen[400]}
          />
        }
      >
        <HomeSection title='Resumo rebanho'>
          <View className='flex-row gap-4 px-5'>
            <StatCard
              className='flex-1'
              label='Grupos'
              value={grupos}
              caption='Grupos Ativos'
              onPress={openHerd}
              accessibilityHint='Abre o módulo Rebanho'
            />
            <StatCard
              className='flex-1'
              label='Animais'
              value={animais}
              caption='Total na Fazenda'
              onPress={openHerd}
              accessibilityHint='Abre o módulo Rebanho'
            />
          </View>
        </HomeSection>

        <HomeSection
          title='Resumo terrenos'
          description={`${terrenos} ${terrenos === 1 ? 'terreno cadastrado' : 'terrenos cadastrados'}`}
        >
          <View className='gap-4 px-5'>
            <StatCard
              layout='inline'
              label='Disponíveis'
              value={counts.DISPONIVEL}
              tone='success'
              description={availableLands.text}
              descriptionBadge={
                availableLands.remaining > 0
                  ? {
                      label: `+${availableLands.remaining}`,
                      accessibilityLabel: `e mais ${availableLands.remaining} ${
                        availableLands.remaining === 1 ? 'terreno' : 'terrenos'
                      }`,
                    }
                  : undefined
              }
              onPress={openLands}
              accessibilityHint='Abre o módulo Terrenos'
            />
            <StatCard
              layout='inline'
              label='Em Uso'
              value={counts.OCUPADO}
              tone='heading'
              description={describeLandsInUse(
                {
                  items: occupations.items,
                  occupiedCount: counts.OCUPADO,
                  isPending: occupations.isPending,
                  isError: occupations.isError,
                },
                now,
              )}
              onPress={openLands}
              accessibilityHint='Abre o módulo Terrenos'
            />
            <StatCard
              layout='inline'
              label='Descanso'
              value={counts.EM_DESCANSO}
              tone='warning'
              description={describeRestingLands(lands.data, now)}
              onPress={openLands}
              accessibilityHint='Abre o módulo Terrenos'
            />
          </View>
        </HomeSection>
      </ScrollView>
    );
  }

  return <AppLayout headerVariant='greeting'>{renderContent()}</AppLayout>;
}
