import { useRef } from 'react';
import { Controller } from 'react-hook-form';
import { type TextInputInstance, View } from 'react-native';

import { AppText, Button, FormGroup, Input } from '@/shared/components';

import { useGroupForm } from '../hooks/useGroupForm';
import type { Group, GroupPayload } from '../types';

interface GroupFormProps {
  initialGroup?: Group;
  submitLabel: string;
  isSubmitting: boolean;
  errorMessage?: string;
  onSubmit: (payload: GroupPayload) => Promise<void>;
}

export function GroupForm({
  initialGroup,
  submitLabel,
  isSubmitting,
  errorMessage,
  onSubmit,
}: GroupFormProps) {
  const quantidadeInputRef = useRef<TextInputInstance>(null);

  const form = useGroupForm({ initialGroup, onSubmit });
  const isBusy = isSubmitting || form.isSubmitting;

  return (
    <View className='gap-6'>
      <Controller
        control={form.control}
        name='nome'
        render={({ field, fieldState }) => (
          <FormGroup label='Nome do grupo' required error={fieldState.error?.message}>
            <Input
              placeholder='Vacas em lactação'
              autoCapitalize='sentences'
              returnKeyType='next'
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              disabled={isBusy}
              onSubmitEditing={() => quantidadeInputRef.current?.focus()}
            />
          </FormGroup>
        )}
      />

      <Controller
        control={form.control}
        name='quantidade'
        render={({ field, fieldState }) => (
          <FormGroup label='Quantidade de animais' required error={fieldState.error?.message}>
            <Input
              ref={quantidadeInputRef}
              placeholder='50'
              keyboardType='number-pad'
              returnKeyType='done'
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              disabled={isBusy}
              onSubmitEditing={form.onSubmit}
            />
          </FormGroup>
        )}
      />

      {errorMessage && (
        <AppText align='center' color='error'>
          {errorMessage}
        </AppText>
      )}

      <Button isLoading={isBusy} disabled={!form.isValid || isBusy} onPress={form.onSubmit}>
        {submitLabel}
      </Button>
    </View>
  );
}
