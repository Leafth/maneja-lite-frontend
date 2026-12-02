import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { loginSchema, type LoginFormData } from '../schemas';

import { useLogin } from './useLogin';

export function useLoginForm() {
  const login = useLogin();

  const {
    control,
    handleSubmit,
    formState: { isValid, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onTouched',
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const submit = handleSubmit(async (data) => {
    try {
      await login.mutateAsync(data);
    } catch {
    }
  });

  return {
    control,

    onSubmit: () => {
      void submit();
    },

    isValid,
    isSubmitting: isSubmitting || login.isPending,
    isError: login.isError,
    error: login.error,
  };
}
