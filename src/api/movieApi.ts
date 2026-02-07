import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/api/movies`;

export interface MovieRequest {
  name: string;
  description: string;
  releaseYear: number;
}

export interface MovieResponse {
  id: number;
  name: string;
  description: string;
  releaseYear: number;
}

export const addMovie = async (
  movie: MovieRequest
): Promise<MovieResponse> => {
  const response = await axios.post<MovieResponse>(API_URL, movie);
  return response.data;
};

export const getMovieById = async (
  id: number
): Promise<MovieResponse> => {
  const response = await axios.get<MovieResponse>(`${API_URL}/${id}`);
  return response.data;
};
