import { Router } from 'express';
import {
  getAllMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
  getGenres,
} from '../moviesStore.js';
import { validateMovieBody } from '../validateMovie.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const result = await getAllMovies({
      q: req.query.q,
      genre: req.query.genre,
      page: req.query.page,
      limit: req.query.limit,
      sort: req.query.sort,
    });
    res.json(result);
  } catch (err) {
    next(err);
  }
});

router.get('/meta/genres', async (_req, res, next) => {
  try {
    const genres = await getGenres();
    res.json(genres);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const movie = await getMovieById(req.params.id);
    if (!movie) {
      return res.status(404).json({ error: 'Movie not found' });
    }
    res.json(movie);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const errors = validateMovieBody(req.body);
    if (errors.length) {
      return res.status(400).json({ errors });
    }

    const movie = await createMovie(req.body);
    res.status(201).json(movie);
  } catch (err) {
    next(err);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const errors = validateMovieBody(req.body, { partial: true });
    if (errors.length) {
      return res.status(400).json({ errors });
    }

    const movie = await updateMovie(req.params.id, req.body);
    if (!movie) {
      return res.status(404).json({ error: 'Movie not found' });
    }
    res.json(movie);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await deleteMovie(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Movie not found' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
