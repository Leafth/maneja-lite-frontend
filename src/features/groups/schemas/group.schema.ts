import { z } from 'zod';

export const groupSchema = z.object({
  nome: z.string().trim().min(1, 'Informe o nome do grupo.'),

  quantidade: z
    .string()
    .trim()
    .min(1, 'Informe a quantidade de animais.')
    .regex(/^\d+$/, 'A quantidade deve ser um número inteiro não negativo.'),
});

export type GroupFormData = z.infer<typeof groupSchema>;
