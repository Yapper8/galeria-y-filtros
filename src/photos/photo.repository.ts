import type { Pool } from 'pg';
import { z } from 'zod';
import { PhotoSchema, type Photo } from './photo.model.js';

export const CreatePhotoInputSchema = PhotoSchema.omit({ id: true, created_at: true });
export type CreatePhotoInput = z.infer<typeof CreatePhotoInputSchema>;

export function createPhotoRepository(pool: Pool) {
  return {
    async list(): Promise<Photo[]> {
      const { rows } = await pool.query<Photo>('SELECT id, title, description, image_url, category_id, created_at::text FROM photos ORDER BY id ASC');
      return rows;
    },
    async getById(id: number): Promise<Photo | null> {
      const { rows } = await pool.query<Photo>('SELECT id, title, description, image_url, category_id, created_at::text FROM photos WHERE id = $1', [id]);
      return rows[0] ?? null;
    },
    async create(input: CreatePhotoInput): Promise<Photo> {
      const { rows } = await pool.query<Photo>(
        'INSERT INTO photos (title, description, image_url, category_id) VALUES ($1, $2, $3, $4) RETURNING id, title, description, image_url, category_id, created_at::text',
        [input.title, input.description, input.image_url, input.category_id]
      );
      return rows[0];
    },
    async remove(id: number): Promise<boolean> {
      const { rowCount } = await pool.query('DELETE FROM photos WHERE id = $1', [id]);
      return (rowCount ?? 0) > 0;
    },
  };
}
