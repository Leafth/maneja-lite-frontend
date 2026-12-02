import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import { groupSchema, type GroupFormData } from '../schemas';
import type { Group, GroupPayload } from '../types';

interface UseGroupFormParams {
  initialGroup?: Group;
  onSubmit: (payload: GroupPayload) => Promise<void>;
}

const EMPTY_VALUES: GroupFormData = {
  nome: '',
  quantidade: '',
};

function toFormData(group: Group): GroupFormData {
  return {
    nome: group.nome,
    quantidade: String(group.quantidade),
  };
}

export function useGroupForm({ initialGroup, onSubmit }: UseGroupFormParams) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { isValid, isSubmitting },
  } = useForm<GroupFormData>({
    resolver: zodResolver(groupSchema),
    mode: 'onTouched',
    defaultValues: initialGroup ? toFormData(initialGroup) : EMPTY_VALUES,
  });

  useEffect(() => {
    if (initialGroup) {
      reset(toFormData(initialGroup));
    }
  }, [initialGroup, reset]);

  const submit = handleSubmit(async (data) => {
    await onSubmit({
      nome: data.nome,
      quantidade: Number(data.quantidade),
    }).catch(() => undefined);
  });

  return {
    control,
    onSubmit: () => {
      void submit();
    },
    isValid,
    isSubmitting,
  };
}
