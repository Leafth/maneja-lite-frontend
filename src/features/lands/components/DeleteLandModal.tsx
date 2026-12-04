import type { ComponentProps } from 'react';
import { ConfirmDeleteModal } from '@/shared/components/ConfirmDeleteModal';

export function DeleteLandModal(props: Omit<ComponentProps<typeof ConfirmDeleteModal>, 'title'>) {
  return <ConfirmDeleteModal title='Excluir terreno?' {...props} />;
}
