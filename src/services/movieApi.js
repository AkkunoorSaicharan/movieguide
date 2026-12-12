const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
export const BACKDROP_BASE_URL = 'https://image.tmdb.org/t/p/original';

const fetchFromTMDB = async (endpoint, params = {}) => {
  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.append('api_key', API_KEY);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== '') {
      url.searchParams.append(key, value);
    }
  });

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`TMDB API Error: ${response.status}`);
  }
  return response.json();
};

export const searchMovies = (query, page = 1) =>
  fetchFromTMDB('/search/movie', { query, page });

export const getMoviesByCategory = (category, page = 1) => {
  if (category === 'trending') {
    return fetchFromTMDB('/trending/movie/week', { page });
  }
  return fetchFromTMDB(`/movie/${category}`, { page }); // popular, top_rated, upcoming
};

export const getGenres = () => fetchFromTMDB('/genre/movie/list');

export const getMovieDetails = (id) =>
  fetchFromTMDB(`/movie/${id}`, {
    append_to_response: 'credits,videos,similar',
  });