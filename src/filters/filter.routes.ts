import { Router } from 'express';
import { z } from 'zod';
import { CreateFilterInputSchema, type createFilterRepository } from './filter.repository.js';

const IdParamSchema = z.object({ id: z.coerce.number().int().positive() });

export function createFilterRouter(repo: ReturnType<typeof createFilterRepository>) {
  const router = Router();

  router.get('/', async (_req, res, next) => {
    try {
      const filters = await repo.list();
      res.json(filters);
    } catch (err) {
      next(err);
    }
  });

  router.get('/:id', async (req, res, next) => {
    try {
      const { id } = IdParamSchema.parse(req.params);
      const filter = await repo.getById(id);
      if (!filter) {
        res.status(404).json({ error: 'Filtro no encontrado' });
        return;
      }
      res.json(filter);
    } catch (err) {
      next(err);
    }
  });

  router.post('/', async (req, res, next) => {
    try {
      const input = CreateFilterInputSchema.parse(req.body);
      const created = await repo.create(input);
      res.status(201).json(created);
    } catch (err) {
      next(err);
    }
  });

  return router;
}
