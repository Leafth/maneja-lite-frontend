import { useQuery } from '@tanstack/react-query';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { setStatusBarStyle } from 'expo-status-bar';
import { ArrowLeftIcon, EllipsisVerticalIcon, PencilIcon, Trash2Icon } from 'lucide-react-native';
import { useCallback, useEffect, useState } from 'react';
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

import { GroupOccupationHistory } from '@/features/occupations/components';
import { useOccupationHistoryByGroup } from '@/features/occupations/hooks';
import { AppText, Button } from '@/shared/components';
import { ConfirmDeleteModal } from '@/shared/components/ConfirmDeleteModal';
import { useDeleteGroup, useGroup } from '../hooks';
import { groupsService } from '../services';

export function GroupDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { top } = useSafeAreaInsets();
  const group = useGroup(id);
  const deleteGroup = useDeleteGroup();
  const history = useOccupationHistoryByGroup(id);

  const occupation = useQuery({
    queryKey: ['groups', 'occupation', id],
    queryFn: () => groupsService.currentOccupation(id),
    enabled: !!id,
    staleTime: 0,
    refetchInterval: 60000,
  });

  const { refetch: refetchGroup } = group;
  const { refetch: refetchOccupation } = occupation;
  const { refetch: refetchHistory } = history;

  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(timer);
  }, []);

  useFocusEffect(
    useCallback(() => {
      setStatusBarStyle('light');
      void refetchGroup();
      void refetchOccupation();
      void refetchHistory();
      return () => setStatusBarStyle('dark');
    }, [refetchGroup, refetchOccupation, refetchHistory]),
  );

  const days = occupation.data
    ? Math.max(0, Math.floor((now - new Date(occupation.data.dataEntrada).getTime()) / 86400000))
    : 0;

  async function handleDelete() {
    try {
      await deleteGroup.mutateAsync(id);
      setConfirmOpen(false);
      router.replace('/(privado)/grupos');
      Toast.show({
        type: 'success',
        text1: 'Grupo excluído',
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
          className='h-12 w-12 items-center justify-center'
          accessibilityRole='button'
          accessibilityLabel='Voltar para rebanho'
          onPress={() => router.replace('/(privado)/grupos')}
        >
          <ArrowLeftIcon size={20} color='white' />
        </Pressable>
        <AppText color='white' weight='medium' className='flex-1' numberOfLines={1}>
          {group.data?.nome ?? 'Grupo'}
        </AppText>
        <Pressable
          className='h-12 w-12 items-center justify-center'
          accessibilityRole='button'
          accessibilityLabel='Opções do grupo'
          accessibilityState={{ expanded: menuOpen }}
          disabled={!group.data || deleteGroup.isPending}
          onPress={() => setMenuOpen(true)}
        >
          <EllipsisVerticalIcon size={20} color='white' />
        </Pressable>
      </View>
      <SafeAreaView edges={['bottom']} className='flex-1 bg-white'>
        {group.isPending ? (
          <View className='flex-1 items-center justify-center'>
            <ActivityIndicator color='#529E77' />
          </View>
        ) : group.isError || !group.data ? (
          <View className='flex-1 justify-center gap-4 px-5'>
            <AppText color='error' align='center'>
              {group.error?.message ?? 'Grupo não encontrado.'}
            </AppText>
            <Button onPress={() => void group.refetch()}>Tentar novamente</Button>
          </View>
        ) : (
          <ScrollView
            contentContainerClassName='px-5 py-6'
            refreshControl={
              <RefreshControl
                refreshing={group.isRefetching || occupation.isRefetching || history.isRefetching}
                onRefresh={() => {
                  void group.refetch();
                  void occupation.refetch();
                  void history.refetch();
                }}
              />
            }
          >
            <View className='flex-row items-start gap-4'>
              <View className='flex-1 items-center gap-2'>
                <AppText size='sm' color='muted' align='center'>
                  Quantidade
                </AppText>
                <AppText align='center'>
                  {group.data.quantidade} {group.data.quantidade === 1 ? 'cabeça' : 'cabeças'}
                </AppText>
              </View>
              <View className='flex-1 items-center gap-2'>
                <AppText size='sm' color='muted' align='center'>
                  Terreno atual
                </AppText>
                {occupation.isPending ? (
                  <ActivityIndicator color='#529E77' />
                ) : occupation.isError ? (
                  <>
                    <AppText color='error' size='sm' align='center'>
                      {occupation.error.message}
                    </AppText>
                    <Button size='md' variant='secondary' onPress={() => void occupation.refetch()}>
                      Tentar novamente
                    </Button>
                  </>
                ) : occupation.data ? (
                  <AppText align='center'>
                    {occupation.data.terreno.nome} ·{' '}
                    {days === 0 ? 'hoje' : `há ${days} ${days === 1 ? 'dia' : 'dias'}`}
                  </AppText>
                ) : (
                  <AppText align='center' color='muted'>
                    Sem terreno alocado
                  </AppText>
                )}
              </View>
            </View>
            <View className='mt-6'>
              <Button
                onPress={() =>
                  router.push({
                    pathname: '/(privado)/ocupacoes/movimentar',
                    params: { groupId: id },
                  })
                }
              >
                Movimentar Grupo
              </Button>
            </View>

            <GroupOccupationHistory history={history} />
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
            accessibilityRole='button'
            accessibilityLabel='Fechar opções'
            onPress={() => setMenuOpen(false)}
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
                router.push({ pathname: '/(privado)/grupos/[id]/editar', params: { id } });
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
                deleteGroup.reset();
                setConfirmOpen(true);
              }}
            >
              <Trash2Icon size={18} color='#18181b' />
              <AppText size='sm'>Excluir</AppText>
            </Pressable>
          </View>
        </View>
      </Modal>
      <ConfirmDeleteModal
        title='Excluir grupo?'
        visible={confirmOpen}
        pending={deleteGroup.isPending}
        error={deleteGroup.error?.message}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => void handleDelete()}
      />
    </SafeAreaView>
  );
}
