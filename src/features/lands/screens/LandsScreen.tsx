import { useRouter } from 'expo-router';
import { PlusIcon } from 'lucide-react-native';
import { FlatList, Image, Pressable, View } from 'react-native';
import { AppText, ErrorState, LoadingState } from '@/shared/components';
import { LandsLayout, LandCard } from '../components';
import { useLands } from '../hooks';

export function LandsScreen() {
  const router = useRouter();
  const lands = useLands();
  return (
    <LandsLayout>
      <View className='gap-3 px-5 pb-5 pt-5'>
        <AppText weight='medium'>TERRENOS</AppText>
        {!!lands.data?.length && (
          <AppText color='muted'>Cadastre e visualize seus terrenos.</AppText>
        )}
      </View>
      {lands.isLoading ? (
        <LoadingState />
      ) : lands.isError ? (
        <ErrorState
          title='Não foi possível carregar os terrenos'
          message={lands.error.message}
          isRetrying={lands.isRefetching}
          onRetry={() => void lands.refetch()}
        />
      ) : (
        <FlatList
          data={lands.data}
          keyExtractor={(land) => land.id}
          refreshing={lands.isRefetching}
          onRefresh={() => void lands.refetch()}
          contentContainerClassName='flex-grow gap-3 px-5 pb-24'
          renderItem={({ item }) => (
            <LandCard
              land={item}
              onPress={() =>
                router.push({
                  pathname: '/(privado)/(tabs)/terrenos/[id]',
                  params: { id: item.id },
                })
              }
            />
          )}
          ListEmptyComponent={
            <View className='gap-4'>
              <AppText color='muted'>Nada por aqui!{'\n'}Cadastre seu primeiro terreno.</AppText>
              <Image
                source={require('../../../../assets/images/group-terreno-bg/image.png')}
                resizeMode='contain'
                className='mt-5 h-72 w-full'
                accessibilityLabel='Ilustração de terreno sem ocupação'
              />
            </View>
          }
        />
      )}
      <Pressable
        accessibilityRole='button'
        accessibilityLabel='Cadastrar terreno'
        onPress={() => router.push('/(privado)/(tabs)/terrenos/novo')}
        style={{ width: 48, height: 48 }}
        className='absolute bottom-24 right-5 items-center justify-center rounded-xl bg-[#529E77]'
      >
        <PlusIcon color='white' size={24} />
      </Pressable>
    </LandsLayout>
  );
}
