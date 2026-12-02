import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Alert } from 'react-native';
import { useForm, useWatch } from 'react-hook-form';

import { registerSchema, type RegisterFormData } from '../schemas';
import { useRegister } from './useRegister';

export function useRegisterForm() {
  const router = useRouter();
  const register = useRegister();

  const {
    control,
    handleSubmit,
    trigger,
    formState: { isValid, isSubmitting, touchedFields },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: 'onTouched',
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const password = useWatch({
    control,
    name: 'password',
  });

  useEffect(() => {
    if (touchedFields.confirmPassword) {
      void trigger('confirmPassword');
    }
  }, [password, touchedFields.confirmPassword, trigger]);

  const submit = handleSubmit(async (data) => {
    try {
      await register.mutateAsync({
        name: data.name,
        email: data.email,
        password: data.password,
      });

      Alert.alert(
        'Conta criada!',
        'Seu cadastro foi realizado com sucesso.',
        [
          {
            text: 'Acessar conta',
            onPress: () => router.replace('/(publico)/login'),
          },
        ],
        { cancelable: false },
      );
    } catch {
      // O erro será disponibilizado pela mutation.
    }
  });

  function goBack() {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace('/(publico)/login');
  }

  return {
    control,

    onSubmit: () => {
      void submit();
    },

    goBack,
    isValid,
    isSubmitting: isSubmitting || register.isPending,
    isError: register.isError,
    error: register.error,
  };
}
