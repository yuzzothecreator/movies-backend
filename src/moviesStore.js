import { readFile, writeFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.join(__dirname, '..', 'data', 'movies.json');

async function readMovies() {
  const raw = await readFile(DATA_PATH, 'utf8');
  return JSON.parse(raw);
}

async function writeMovies(movies) {
  await writeFile(DATA_PATH, JSON.stringify(movies, null, 2) + '\n', 'utf8');
}

export async function getAllMovies({ q, genre, page, limit, sort } = {}) {
  let movies = await readMovies();

  if (q) {
    const term = q.toLowerCase();
    movies = movies.filter(
      (m) =>
        m.title.toLowerCase().includes(term) ||
        m.director.toLowerCase().includes(term) ||
        m.description.toLowerCase().includes(term)
    );
  }

  if (genre) {
    const g = genre.toLowerCase();
    movies = movies.filter((m) =>
      m.genre.some((item) => item.toLowerCase() === g)
    );
  }

  if (sort === 'rating') {
    movies = [...movies].sort((a, b) => b.rating - a.rating);
  } else if (sort === 'year') {
    movies = [...movies].sort((a, b) => b.year - a.year);
  } else if (sort === 'title') {
    movies = [...movies].sort((a, b) => a.title.localeCompare(b.title));
  }

  const total = movies.length;
  const pageNum = Math.max(Number(page) || 1, 1);
  const limitNum = Math.min(Math.max(Number(limit) || total || 10, 1), 100);
  const start = (pageNum - 1) * limitNum;
  const data = movies.slice(start, start + limitNum);

  return {
    data,
    total,
    page: pageNum,
    limit: limitNum,
    totalPages: Math.max(Math.ceil(total / limitNum), 1),
  };
}

export async function getGenres() {
  const movies = await readMovies();
  const set = new Set();
  for (const movie of movies) {
    for (const g of movie.genre) set.add(g);
  }
  return [...set].sort((a, b) => a.localeCompare(b));
}

export async function getMovieById(id) {
  const movies = await readMovies();
  return movies.find((m) => m.id === id) ?? null;
}

export async function createMovie(payload) {
  const movies = await readMovies();
  const movie = {
    id: randomUUID(),
    title: payload.title,
    year: Number(payload.year),
    genre: Array.isArray(payload.genre) ? payload.genre : [payload.genre],
    director: payload.director,
    rating: Number(payload.rating),
    posterUrl: payload.posterUrl ?? '',
    description: payload.description ?? '',
    createdAt: new Date().toISOString(),
  };

  movies.push(movie);
  await writeMovies(movies);
  return movie;
}

export async function updateMovie(id, payload) {
  const movies = await readMovies();
  const index = movies.findIndex((m) => m.id === id);
  if (index === -1) return null;

  const current = movies[index];
  const updated = {
    ...current,
    title: payload.title ?? current.title,
    year: payload.year !== undefined ? Number(payload.year) : current.year,
    genre:
      payload.genre !== undefined
        ? Array.isArray(payload.genre)
          ? payload.genre
          : [payload.genre]
        : current.genre,
    director: payload.director ?? current.director,
    rating:
      payload.rating !== undefined ? Number(payload.rating) : current.rating,
    posterUrl:
      payload.posterUrl !== undefined ? payload.posterUrl : current.posterUrl,
    description:
      payload.description !== undefined
        ? payload.description
        : current.description,
  };

  movies[index] = updated;
  await writeMovies(movies);
  return updated;
}

export async function deleteMovie(id) {
  const movies = await readMovies();
  const index = movies.findIndex((m) => m.id === id);
  if (index === -1) return false;

  movies.splice(index, 1);
  await writeMovies(movies);
  return true;
}
