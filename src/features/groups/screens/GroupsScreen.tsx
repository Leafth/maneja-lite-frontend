import { useRouter } from 'expo-router';
import { PlusIcon } from 'lucide-react-native';
import { ActivityIndicator, FlatList, View } from 'react-native';

import { AppText, Button } from '@/shared/components';
import { AppLayout } from '@/shared/components/AppLayout';
import colors from '@/styles/colors';

import { GroupCard } from '../components';
import { useGroups } from '../hooks';

export function GroupsScreen() {
  const router = useRouter();
  const { data: groups, isLoading, isError, error, refetch, isRefetching } = useGroups();

  function renderContent() {
    if (isLoading) {
      return (
        <View className='flex-1 items-center justify-center'>
          <ActivityIndicator color={colors.forestGreen[400]} />
        </View>
      );
    }

    if (isError) {
      return (
        <View className='flex-1 items-center justify-center gap-4 px-6'>
          <AppText align='center' color='error'>
            {error?.message ?? 'Não foi possível carregar os grupos.'}
          </AppText>

          <Button variant='secondary' onPress={() => void refetch()}>
            Tentar novamente
          </Button>
        </View>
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
          <View className='flex-1 items-center justify-center gap-2'>
            <AppText weight='semiBold'>Nada por aqui</AppText>
            <AppText color='muted' align='center'>
              Cadastre seu primeiro grupo de animais.
            </AppText>
          </View>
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
