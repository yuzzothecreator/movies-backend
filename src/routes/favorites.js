import { Router } from 'express';
import {
  listFavorites,
  addFavorite,
  removeFavorite,
} from '../favoritesStore.js';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const favorites = await listFavorites();
    res.json(favorites);
  } catch (err) {
    next(err);
  }
});

router.post('/:movieId', async (req, res, next) => {
  try {
    const result = await addFavorite(req.params.movieId);

    if (!result.ok && result.reason === 'not_found') {
      return res.status(404).json({ error: 'Movie not found' });
    }

    if (!result.ok && result.reason === 'already_exists') {
      return res.status(409).json({ error: 'Movie already in favorites' });
    }

    res.status(201).json(result.movie);
  } catch (err) {
    next(err);
  }
});

router.delete('/:movieId', async (req, res, next) => {
  try {
    const removed = await removeFavorite(req.params.movieId);
    if (!removed) {
      return res.status(404).json({ error: 'Favorite not found' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
