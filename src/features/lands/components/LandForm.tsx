import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { View } from 'react-native';
import { AppText, Button, FormGroup, Input } from '@/shared/components';
import { landSchema, type LandFormData } from '../schemas';
import type { LandPayload } from '../types';

interface LandFormProps {
  initialValues?: LandPayload;
  submitLabel: string;
  errorMessage?: string;
  onSubmit: (payload: LandPayload) => Promise<void>;
}

export function LandForm({ initialValues, submitLabel, errorMessage, onSubmit }: LandFormProps) {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LandFormData>({
    resolver: zodResolver(landSchema),
    defaultValues: {
      nome: initialValues?.nome ?? '',
      periodoDescanso: initialValues ? String(initialValues.periodoDescanso) : '',
    },
    mode: 'onTouched',
  });
  const submit = handleSubmit(async (data) => {
    try {
      await onSubmit({ nome: data.nome, periodoDescanso: Number(data.periodoDescanso) });
    } catch {
      /* A mutation apresenta a mensagem da API no formulário. */
    }
  });
  return (
    <View className='gap-5'>
      <Controller
        control={control}
        name='nome'
        render={({ field, fieldState }) => (
          <FormGroup label='Nome' required error={fieldState.error?.message}>
            <Input
              placeholder='Terreno Norte'
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              disabled={isSubmitting}
              autoCapitalize='sentences'
            />
          </FormGroup>
        )}
      />
      <Controller
        control={control}
        name='periodoDescanso'
        render={({ field, fieldState }) => (
          <FormGroup label='Período de Descanso (dias)' required error={fieldState.error?.message}>
            <Input
              placeholder='21'
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              disabled={isSubmitting}
              keyboardType='number-pad'
            />
          </FormGroup>
        )}
      />
      {!!errorMessage && <AppText color='error'>{errorMessage}</AppText>}
      <Button className='bg-[#529E77]' isLoading={isSubmitting} onPress={() => void submit()}>
        {submitLabel}
      </Button>
    </View>
  );
}
