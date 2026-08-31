const imageBase =
  import.meta.env.VITE_TMDB_IMAGE_BASE_URL || "https://image.tmdb.org/t/p";

export const posterUrl = (path, size = "w500") =>
  path ? `${imageBase}/${size}${path}` : "/placeholder-poster.svg";

export const backdropUrl = (path, size = "original") =>
  path ? `${imageBase}/${size}${path}` : "";