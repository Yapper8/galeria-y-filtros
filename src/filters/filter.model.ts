import { z } from 'zod';

export const FilterSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1).max(100),
  css_rule: z.string().min(1).max(200),
  intensity_default: z.number().int().min(0).max(100),
});

export type Filter = z.infer<typeof FilterSchema>;
