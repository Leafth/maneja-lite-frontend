import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { setStatusBarStyle } from 'expo-status-bar';
import { ArrowLeftIcon, EllipsisVerticalIcon, PencilIcon, Trash2Icon } from 'lucide-react-native';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  RefreshControl,
  ScrollView,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';

import { LandOccupationHistory } from '@/features/occupations/components';
import { useOccupationHistoryByLand } from '@/features/occupations/hooks';
import { AppText, Button } from '@/shared/components';
import { useGoBack } from '@/shared/hooks';
import { DeleteLandModal, LandSummary } from '../components';
import { useDeleteLand, useLand } from '../hooks';

export function LandDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const goBack = useGoBack('/(privado)/(tabs)/terrenos');
  const { top } = useSafeAreaInsets();
  const land = useLand(id);
  const remove = useDeleteLand(id);
  const history = useOccupationHistoryByLand(id);

  const { refetch: refetchHistory } = history;

  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setStatusBarStyle('light');
      void refetchHistory();
      return () => setStatusBarStyle('dark');
    }, [refetchHistory]),
  );

  async function handleDelete() {
    try {
      await remove.mutateAsync();
      setConfirmOpen(false);
      goBack();
      Toast.show({
        type: 'success',
        text1: 'Terreno excluído',
        position: 'bottom',
        bottomOffset: 85,
      });
    } catch {
      /* A mensagem da API aparece na confirmação. */
    }
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} className='flex-1 bg-[#081711]'>
      <View className='h-16 flex-row items-center gap-3 px-2'>
        <Pressable
          accessibilityRole='button'
          accessibilityLabel='Voltar para terrenos'
          onPress={goBack}
          className='h-12 w-12 items-center justify-center'
        >
          <ArrowLeftIcon size={20} color='white' />
        </Pressable>
        <AppText color='white' weight='medium' className='flex-1' numberOfLines={1}>
          {land.data?.nome ?? 'Terreno'}
        </AppText>
        <Pressable
          accessibilityRole='button'
          accessibilityLabel='Opções do terreno'
          accessibilityState={{ expanded: menuOpen }}
          disabled={!land.data || remove.isPending}
          onPress={() => setMenuOpen(true)}
          className='h-12 w-12 items-center justify-center'
        >
          <EllipsisVerticalIcon size={20} color='white' />
        </Pressable>
      </View>
      <SafeAreaView edges={['bottom']} className='flex-1 bg-white'>
        {land.isPending ? (
          <View className='flex-1 items-center justify-center'>
            <ActivityIndicator color='#529E77' />
          </View>
        ) : land.isError || !land.data ? (
          <View className='flex-1 justify-center gap-4 px-5'>
            <AppText color='error' align='center'>
              {land.error?.message ?? 'Terreno não encontrado.'}
            </AppText>
            <Button onPress={() => void land.refetch()}>Tentar novamente</Button>
          </View>
        ) : (
          <ScrollView
            contentContainerClassName='p-5'
            refreshControl={
              <RefreshControl
                refreshing={land.isRefetching || history.isRefetching}
                onRefresh={() => {
                  void land.refetch();
                  void history.refetch();
                }}
              />
            }
          >
            <LandSummary land={land.data} />

            {land.data.status === 'DISPONIVEL' && (
              <View className='mt-5'>
                <Button
                  className='h-[52px]'
                  onPress={() =>
                    router.push({
                      pathname: '/(privado)/ocupacoes/alocar',
                      params: { landId: id },
                    })
                  }
                >
                  Alocar Grupo
                </Button>
              </View>
            )}

            <LandOccupationHistory history={history} status={land.data.status} />
          </ScrollView>
        )}
      </SafeAreaView>
      <Modal
        visible={menuOpen}
        transparent
        animationType='fade'
        onRequestClose={() => setMenuOpen(false)}
      >
        <View className='flex-1'>
          <Pressable
            className='absolute inset-0'
            onPress={() => setMenuOpen(false)}
            accessibilityRole='button'
            accessibilityLabel='Fechar opções'
          />
          <View
            className='absolute right-4 min-w-[160px] rounded-2xl border border-neutral-border bg-white p-2 shadow-lg'
            style={{ top: top + 52 }}
          >
            <Pressable
              className='flex-row items-center gap-3 rounded-lg px-3 py-3'
              accessibilityRole='button'
              onPress={() => {
                setMenuOpen(false);
                router.push({ pathname: '/(privado)/(tabs)/terrenos/[id]/editar', params: { id } });
              }}
            >
              <PencilIcon size={18} color='#18181b' />
              <AppText size='sm'>Editar</AppText>
            </Pressable>
            <Pressable
              className='flex-row items-center gap-3 rounded-lg px-3 py-3'
              accessibilityRole='button'
              onPress={() => {
                setMenuOpen(false);
                remove.reset();
                setConfirmOpen(true);
              }}
            >
              <Trash2Icon size={18} color='#18181b' />
              <AppText size='sm'>Excluir</AppText>
            </Pressable>
          </View>
        </View>
      </Modal>
      <DeleteLandModal
        visible={confirmOpen}
        pending={remove.isPending}
        error={remove.error?.message}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => void handleDelete()}
      />
    </SafeAreaView>
  );
}
