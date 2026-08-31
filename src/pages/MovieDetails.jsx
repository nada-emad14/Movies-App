import { useEffect, useState } from "react";
import { ArrowLeft, Calendar, Clock, Play, Star } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { getMovieDetails } from "../services/movieService";
import { backdropUrl, posterUrl } from "../utils/image";
import MovieGrid from "../components/MovieGrid";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const { data } = await getMovieDetails(id);
        setMovie(data);
      } catch {
        setError("Could not load this movie.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <Loading text="Loading movie details..." />;
  if (error) return <ErrorMessage message={error} />;
  if (!movie) return null;

  const trailer = movie.videos?.results?.find(
    (video) => video.site === "YouTube" && video.type === "Trailer"
  );
  const cast = movie.credits?.cast?.slice(0, 8) || [];

  return (
    <div>
      <section className="relative overflow-hidden">
        <img
          src={backdropUrl(movie.backdrop_path)}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-25 blur-[1px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07070a]/50 via-[#07070a]/90 to-[#07070a]" />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <Link to="/" className="mb-10 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white">
            <ArrowLeft size={17} />
            Back to movies
          </Link>

          <div className="grid gap-8 md:grid-cols-[280px_1fr] lg:grid-cols-[320px_1fr]">
            <img
              src={posterUrl(movie.poster_path, "w500")}
              alt={movie.title}
              className="mx-auto w-full max-w-[320px] rounded-2xl border border-white/10 shadow-2xl shadow-black/50"
            />

            <div className="flex flex-col justify-center">
              <div className="flex flex-wrap gap-2">
                {movie.genres?.map((genre) => (
                  <span key={genre.id} className="rounded-full bg-white/10 px-3 py-1 text-xs text-zinc-300">
                    {genre.name}
                  </span>
                ))}
              </div>

              <h1 className="mt-4 text-4xl font-black sm:text-6xl">{movie.title}</h1>
              {movie.tagline && <p className="mt-3 text-lg italic text-zinc-500">“{movie.tagline}”</p>}

              <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-zinc-300">
                <span className="flex items-center gap-1.5 text-yellow-400">
                  <Star size={17} className="fill-current" />
                  {movie.vote_average?.toFixed(1)}
                </span>
                <span className="flex items-center gap-1.5"><Calendar size={16} />{movie.release_date || "N/A"}</span>
                {movie.runtime > 0 && <span className="flex items-center gap-1.5"><Clock size={16} />{movie.runtime} min</span>}
              </div>

              <p className="mt-6 max-w-3xl leading-7 text-zinc-300">{movie.overview}</p>

              {trailer && (
                <a
                  href={`https://www.youtube.com/watch?v=${trailer.key}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-red-500 px-6 py-3 font-bold transition hover:bg-red-400"
                >
                  <Play size={18} className="fill-current" />
                  Watch Trailer
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {cast.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-2xl font-black">Top Cast</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {cast.map((person) => (
              <div key={person.credit_id} className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
                <img src={posterUrl(person.profile_path, "w185")} alt={person.name} className="aspect-[2/3] w-full object-cover" />
                <div className="p-3">
                  <p className="line-clamp-2 text-sm font-bold">{person.name}</p>
                  <p className="mt-1 line-clamp-1 text-xs text-zinc-500">{person.character}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {movie.similar?.results?.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-2xl font-black">You May Also Like</h2>
          <MovieGrid movies={movie.similar.results.slice(0, 6)} />
        </section>
      )}
    </div>
  );
}