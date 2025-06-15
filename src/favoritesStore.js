import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getMovieById } from './moviesStore.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.join(__dirname, '..', 'data', 'favorites.json');

async function readFavorites() {
  const raw = await readFile(DATA_PATH, 'utf8');
  return JSON.parse(raw);
}

async function writeFavorites(favorites) {
  await writeFile(DATA_PATH, JSON.stringify(favorites, null, 2) + '\n', 'utf8');
}

export async function listFavorites() {
  const ids = await readFavorites();
  const movies = [];

  for (const id of ids) {
    const movie = await getMovieById(id);
    if (movie) movies.push(movie);
  }

  return movies;
}

export async function addFavorite(movieId) {
  const movie = await getMovieById(movieId);
  if (!movie) return { ok: false, reason: 'not_found' };

  const favorites = await readFavorites();
  if (favorites.includes(movieId)) {
    return { ok: false, reason: 'already_exists', movie };
  }

  favorites.push(movieId);
  await writeFavorites(favorites);
  return { ok: true, movie };
}

export async function removeFavorite(movieId) {
  const favorites = await readFavorites();
  const index = favorites.indexOf(movieId);
  if (index === -1) return false;

  favorites.splice(index, 1);
  await writeFavorites(favorites);
  return true;
}
