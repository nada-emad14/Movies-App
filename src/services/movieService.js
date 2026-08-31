import api from "./api";

export const getTrendingMovies = () =>
  api.get("/trending/movie/week");

export const getPopularMovies = (page = 1) =>
  api.get("/movie/popular", { params: { page } });

export const getTopRatedMovies = (page = 1) =>
  api.get("/movie/top_rated", { params: { page } });

export const searchMovies = (query, page = 1) =>
  api.get("/search/movie", {
    params: { query, page, include_adult: false },
  });

export const getMovieDetails = (id) =>
  api.get(`/movie/${id}`, {
    params: { append_to_response: "credits,videos,similar" },
  });