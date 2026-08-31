import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { searchMovies } from "../services/movieService";
import MovieGrid from "../components/MovieGrid";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

export default function Search() {
  const [params] = useSearchParams();
  const query = params.get("query")?.trim() || "";
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query) {
      setMovies([]);
      return;
    }

    let active = true;
    const run = async () => {
      try {
        setLoading(true);
        setError("");
        const { data } = await searchMovies(query);
        if (active) setMovies(data.results || []);
      } catch {
        if (active) setError("Search failed. Please try again.");
      } finally {
        if (active) setLoading(false);
      }
    };

    run();
    return () => { active = false; };
  }, [query]);

  return (
    <section className="mx-auto min-h-[75vh] max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-400">Search</p>
        <h1 className="mt-2 text-3xl font-black sm:text-4xl">
          {query ? <>Results for “{query}”</> : "Find your next movie"}
        </h1>
      </div>

      {loading && <Loading text="Searching TMDB..." />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && query && <MovieGrid movies={movies} />}
      {!loading && !error && !query && (
        <div className="rounded-2xl border border-dashed border-white/10 p-12 text-center text-zinc-500">
          Use the search bar above to discover movies.
        </div>
      )}
    </section>
  );
}