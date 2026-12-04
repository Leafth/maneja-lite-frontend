import { useRouter } from 'expo-router';
import { PlusIcon } from 'lucide-react-native';
import { FlatList, View } from 'react-native';

import { AppText, Button, EmptyState, ErrorState, LoadingState } from '@/shared/components';
import { AppLayout } from '@/shared/components/AppLayout';
import colors from '@/styles/colors';

import { GroupCard } from '../components';
import { useGroups } from '../hooks';

export function GroupsScreen() {
  const router = useRouter();
  const { data: groups, isLoading, isError, error, refetch, isRefetching } = useGroups();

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
        contentContainerClassName='flex-grow gap-3 px-6 pb-28'
        refreshing={isRefetching}
        onRefresh={() => void refetch()}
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
      <View className='flex-1 bg-white'>
        <AppText weight='medium' className='px-6 pb-4 pt-5'>
          REBANHO
        </AppText>

        <AppText color='muted' className='px-6 pb-4'>
          Cadastre e visualize seus grupos de animais.
        </AppText>

        {renderContent()}

        <View className='absolute bottom-8 right-6' style={{ width: 48, height: 48 }}>
          <Button
            size='icon'
            style={{ width: 48, height: 48 }}
            accessibilityLabel='Cadastrar grupo'
            onPress={() => router.push('/(privado)/(tabs)/grupos/novo')}
          >
            <PlusIcon size={24} color={colors.white} />
          </Button>
        </View>
      </View>
    </AppLayout>
  );
}
