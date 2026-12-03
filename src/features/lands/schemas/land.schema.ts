import { z } from 'zod';
export const landSchema = z.object({
  nome: z.string().trim().min(1, 'Informe o nome do terreno.'),
  periodoDescanso: z
    .string()
    .trim()
    .min(1, 'Informe o período de descanso.')
    .regex(/^\d+$/, 'Informe um número inteiro maior ou igual a zero.')
    .refine(
      (value) => Number.isSafeInteger(Number(value)) && Number(value) <= 2147483647,
      'Período de descanso muito grande.',
    ),
});
export type LandFormData = z.infer<typeof landSchema>;
