import { Router } from 'express';
import { z } from 'zod';
import {
  CreatePhotoInputSchema,
  UpdatePhotoInputSchema,
  type createPhotoRepository,
} from './photo.repository.js';

const IdParamSchema = z.object({ id: z.coerce.number().int().positive() });

export function createPhotoRouter(repo: ReturnType<typeof createPhotoRepository>) {
  const router = Router();

  router.get('/', async (_req, res, next) => {
    try {
      const photos = await repo.list();
      res.json(photos);
    } catch (err) {
      next(err);
    }
  });

  router.get('/:id', async (req, res, next) => {
    try {
      const { id } = IdParamSchema.parse(req.params);
      const photo = await repo.getById(id);
      if (!photo) {
        res.status(404).json({ error: 'Foto no encontrada' });
        return;
      }
      res.json(photo);
    } catch (err) {
      next(err);
    }
  });

  router.post('/', async (req, res, next) => {
    try {
      const input = CreatePhotoInputSchema.parse(req.body);
      const created = await repo.create(input);
      res.status(201).json(created);
    } catch (err) {
      next(err);
    }
  });

  router.patch('/:id', async (req, res, next) => {
    try {
      const { id } = IdParamSchema.parse(req.params);
      const input = UpdatePhotoInputSchema.parse(req.body);
      const updated = await repo.update(id, input);
      if (!updated) {
        res.status(404).json({ error: 'Foto no encontrada' });
        return;
      }
      res.json(updated);
    } catch (err) {
      next(err);
    }
  });

  router.delete('/:id', async (req, res, next) => {
    try {
      const { id } = IdParamSchema.parse(req.params);
      const deleted = await repo.remove(id);
      if (!deleted) {
        res.status(404).json({ error: 'Foto no encontrada' });
        return;
      }
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  });

  return router;
}
