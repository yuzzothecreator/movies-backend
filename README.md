# Movies Backend

Express REST API for movies and favorites. Data is stored in JSON files under `data/`.

## Setup

```bash
npm install
npm run dev
```

Server: `http://localhost:3000`

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Health check |
| GET | `/api/movies` | List movies (`?q=`, `?genre=`, `?page=`, `?limit=`, `?sort=rating\|year\|title`) |
| GET | `/api/movies/meta/genres` | List all genres |
| GET | `/api/movies/:id` | Get one movie |
| POST | `/api/movies` | Create movie |
| PUT | `/api/movies/:id` | Update movie |
| DELETE | `/api/movies/:id` | Delete movie |
| GET | `/api/favorites` | List favorite movies |
| POST | `/api/favorites/:movieId` | Add movie to favorites |
| DELETE | `/api/favorites/:movieId` | Remove movie from favorites |

### Create body

```json
{
  "title": "Dune",
  "year": 2021,
  "genre": ["Sci-Fi", "Adventure"],
  "director": "Denis Villeneuve",
  "rating": 8.0,
  "posterUrl": "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
  "description": "A noble family becomes embroiled in a war for control over the galaxy's most valuable asset."
}
```
