import { z } from 'zod';

export const PhotoSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().min(1).max(150),
  description: z.string().max(500).nullable(),
  image_url: z.string().url(),
  category_id: z.number().int().positive(),
  created_at: z.string(),
});

export type Photo = z.infer<typeof PhotoSchema>;
