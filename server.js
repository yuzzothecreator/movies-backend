import express from 'express';
import cors from 'cors';
import moviesRouter from './src/routes/movies.js';
import favoritesRouter from './src/routes/favorites.js';
import { requestLogger } from './src/middleware/logger.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(requestLogger);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/movies', moviesRouter);
app.use('/api/favorites', favoritesRouter);

app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Movies API running at http://localhost:${PORT}`);
});
