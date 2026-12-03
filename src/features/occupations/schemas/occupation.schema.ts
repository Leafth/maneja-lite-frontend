import { z } from 'zod';

export const occupationSchema = z.object({
  groupId: z.string().uuid('Grupo inválido.'),
  landId: z.string().uuid('Terreno inválido.'),
  source: z.enum(['group', 'land']),
});

export type OccupationFormData = z.infer<typeof occupationSchema>;
