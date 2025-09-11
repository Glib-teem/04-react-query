import type { MultiSearchResponse } from '../types/movie';

const API_KEY = 'YOUR_API_KEY_HERE';
const BASE_URL = 'https://api.themoviedb.org/3';

interface FetchMoviesParams {
  query: string;
  page: number;
}

export const fetchMovies = async ({
  query,
  page,
}: FetchMoviesParams): Promise<MultiSearchResponse> => {
  if (!query) {
    throw new Error('Search query is required.');
  }

  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
      query
    )}&page=${page}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch movies. Please try again.');
  }

  const data: MultiSearchResponse = await response.json();
  return data;
};
