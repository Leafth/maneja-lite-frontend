import { Modal, Pressable, View } from 'react-native';
import { AppText, Button } from '@/shared/components';

export function ConfirmDeleteModal({
  title,
  visible,
  pending,
  error,
  onCancel,
  onConfirm,
}: {
  title: string;
  visible: boolean;
  pending: boolean;
  error?: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType='fade'
      onRequestClose={() => {
        if (!pending) onCancel();
      }}
    >
      <View className='bg-black/40 flex-1 items-center justify-center px-8'>
        <Pressable
          className='absolute inset-0'
          disabled={pending}
          onPress={onCancel}
          accessibilityRole='button'
          accessibilityLabel='Cancelar exclusão'
        />
        <View className='w-full max-w-sm gap-5 rounded-xl bg-white p-6' accessibilityViewIsModal>
          <AppText weight='medium' align='center'>
            {title}
          </AppText>
          <AppText size='sm' color='muted' align='center'>
            Essa ação não pode ser revertida
          </AppText>
          {!!error && (
            <AppText color='error' size='sm' align='center'>
              {error}
            </AppText>
          )}
          <View className='flex-row gap-4'>
            <View className='flex-1'>
              <Button size='md' variant='secondary' disabled={pending} onPress={onCancel}>
                Cancelar
              </Button>
            </View>
            <View className='flex-1'>
              <Button size='md' className='bg-[#C92A2A]' isLoading={pending} onPress={onConfirm}>
                <AppText color='white' weight='medium'>
                  Excluir
                </AppText>
              </Button>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}
