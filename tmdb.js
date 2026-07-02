const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_BASE = 'https://image.tmdb.org/t/p';

function apiKey() {
  return process.env.NEXT_PUBLIC_TMDB_API_KEY;
}

async function tmdbFetch(path, params = {}) {
  const url = new URL(BASE_URL + path);
  url.searchParams.set('api_key', apiKey());
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`TMDB error ${res.status}`);
  return res.json();
}

export function posterUrl(path, size = 'w500') {
  if (!path) return '/no-poster.png';
  return `${IMG_BASE}/${size}${path}`;
}

export function backdropUrl(path, size = 'original') {
  if (!path) return null;
  return `${IMG_BASE}/${size}${path}`;
}

export async function getTrending() {
  return tmdbFetch('/trending/movie/week');
}

export async function getPopular(page = 1) {
  return tmdbFetch('/movie/popular', { page });
}

export async function searchMovies(query, page = 1) {
  return tmdbFetch('/search/movie', { query, page });
}

export async function getMovieDetail(tmdbId) {
  return tmdbFetch(`/movie/${tmdbId}`, { append_to_response: 'credits,videos' });
}

export async function discoverByGenre(genreId, page = 1) {
  return tmdbFetch('/discover/movie', { with_genres: genreId, page });
}
