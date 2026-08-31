import MovieCard from "./MovieCard";

export default function MovieGrid({ movies = [] }) {
  if (!movies.length) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-12 text-center text-zinc-400">
        No movies found.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}