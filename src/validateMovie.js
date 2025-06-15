export function validateMovieBody(body, { partial = false } = {}) {
  const errors = [];
  const required = ['title', 'year', 'genre', 'director', 'rating'];

  if (!partial) {
    for (const field of required) {
      if (body[field] === undefined || body[field] === '') {
        errors.push(`${field} is required`);
      }
    }
  }

  if (body.title !== undefined && String(body.title).trim().length < 1) {
    errors.push('title cannot be empty');
  }

  if (body.year !== undefined && Number.isNaN(Number(body.year))) {
    errors.push('year must be a number');
  }

  if (body.rating !== undefined) {
    const rating = Number(body.rating);
    if (Number.isNaN(rating) || rating < 0 || rating > 10) {
      errors.push('rating must be a number between 0 and 10');
    }
  }

  if (
    body.posterUrl !== undefined &&
    body.posterUrl !== '' &&
    typeof body.posterUrl === 'string' &&
    !/^https?:\/\//i.test(body.posterUrl)
  ) {
    errors.push('posterUrl must be a valid http(s) URL');
  }

  return errors;
}
