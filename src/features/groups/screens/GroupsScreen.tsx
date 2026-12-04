import { useRouter } from 'expo-router';
import { FlatList, View } from 'react-native';

import {
  AppText,
  EmptyState,
  ErrorState,
  FloatingActionButton,
  LoadingState,
} from '@/shared/components';
import { AppLayout } from '@/shared/components/AppLayout';
import { usePullToRefresh } from '@/shared/hooks';

import { GroupCard } from '../components';
import { useGroups } from '../hooks';

export function GroupsScreen() {
  const router = useRouter();
  const { data: groups, isLoading, isError, error, refetch, isRefetching } = useGroups();
  const { isRefreshing, onRefresh } = usePullToRefresh(refetch);

  function renderContent() {
    if (isLoading) {
      return <LoadingState />;
    }

    if (isError) {
      return (
        <ErrorState
          title='Não foi possível carregar os grupos'
          message={error?.message ?? 'Tente novamente.'}
          isRetrying={isRefetching}
          onRetry={() => void refetch()}
        />
      );
    }

    return (
      <FlatList
        data={groups}
        keyExtractor={(group) => group.id}
        contentContainerClassName='flex-grow gap-3 px-5 pb-28'
        refreshing={isRefreshing}
        onRefresh={onRefresh}
        renderItem={({ item }) => (
          <GroupCard
            group={item}
            onPress={() =>
              router.push({ pathname: '/(privado)/(tabs)/grupos/[id]', params: { id: item.id } })
            }
            onMove={() =>
              router.push({
                pathname: '/(privado)/ocupacoes/movimentar',
                params: { groupId: item.id },
              })
            }
          />
        )}
        ListEmptyComponent={
          <EmptyState title='Nada por aqui' description='Cadastre seu primeiro grupo de animais.' />
        }
      />
    );
  }

  return (
    <AppLayout>
      <View className='flex-1'>
        <View className='gap-3 px-5 pb-5 pt-5'>
          <AppText weight='medium'>REBANHO</AppText>
          <AppText color='muted'>Cadastre e visualize seus grupos de animais.</AppText>
        </View>

        {renderContent()}

        <FloatingActionButton
          accessibilityLabel='Cadastrar grupo'
          onPress={() => router.push('/(privado)/(tabs)/grupos/novo')}
        />
      </View>
    </AppLayout>
  );
}
