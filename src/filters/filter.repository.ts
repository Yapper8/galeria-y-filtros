import type { Pool } from 'pg';
import { z } from 'zod';
import { FilterSchema, type Filter } from './filter.model.js';

export const CreateFilterInputSchema = FilterSchema.omit({ id: true });
export type CreateFilterInput = z.infer<typeof CreateFilterInputSchema>;

export function createFilterRepository(pool: Pool) {
  return {
    async list(): Promise<Filter[]> {
      const { rows } = await pool.query<Filter>('SELECT id, name, css_rule, intensity_default FROM filters ORDER BY id ASC');
      return rows;
    },
    async getById(id: number): Promise<Filter | null> {
      const { rows } = await pool.query<Filter>('SELECT id, name, css_rule, intensity_default FROM filters WHERE id = $1', [id]);
      return rows[0] ?? null;
    },
    async create(input: CreateFilterInput): Promise<Filter> {
      const { rows } = await pool.query<Filter>(
        'INSERT INTO filters (name, css_rule, intensity_default) VALUES ($1, $2, $3) RETURNING id, name, css_rule, intensity_default',
        [input.name, input.css_rule, input.intensity_default]
      );
      return rows[0];
    },
  };
}
