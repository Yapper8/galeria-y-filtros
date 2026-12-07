import type { Pool } from 'pg';
import { z } from 'zod';
import { PhotoSchema, type Photo } from './photo.model.js';

export const CreatePhotoInputSchema = PhotoSchema.omit({ id: true, created_at: true });
export type CreatePhotoInput = z.infer<typeof CreatePhotoInputSchema>;

export const UpdatePhotoInputSchema = CreatePhotoInputSchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  { message: 'Debes enviar al menos un campo para actualizar' }
);
export type UpdatePhotoInput = z.infer<typeof UpdatePhotoInputSchema>;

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
    async update(id: number, input: UpdatePhotoInput): Promise<Photo | null> {
      const current = await this.getById(id);
      if (!current) {
        return null;
      }
      const nextTitle = input.title ?? current.title;
      const nextDescription = input.description ?? current.description;
      const nextImageUrl = input.image_url ?? current.image_url;
      const nextCategoryId = input.category_id !== undefined ? input.category_id : current.category_id;

      const { rows } = await pool.query<Photo>(
        'UPDATE photos SET title = $1, description = $2, image_url = $3, category_id = $4 WHERE id = $5 RETURNING id, title, description, image_url, category_id, created_at::text',
        [nextTitle, nextDescription, nextImageUrl, nextCategoryId, id]
      );
      return rows[0] ?? null;
    },
    async remove(id: number): Promise<boolean> {
      const { rowCount } = await pool.query('DELETE FROM photos WHERE id = $1', [id]);
      return (rowCount ?? 0) > 0;
    },
  };
}
