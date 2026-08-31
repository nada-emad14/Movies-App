import { useEffect, useState } from "react";
import { Play, Star, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { getPopularMovies, getTopRatedMovies, getTrendingMovies } from "../services/movieService";
import { backdropUrl, posterUrl } from "../utils/image";
import MovieGrid from "../components/MovieGrid";
import Section from "../components/Section";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

export default function Home() {
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [hero, setHero] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadMovies = async () => {
    try {
      setLoading(true);
      setError("");
      const [trendRes, popularRes, ratedRes] = await Promise.all([
        getTrendingMovies(),
        getPopularMovies(),
        getTopRatedMovies(),
      ]);
      const trend = trendRes.data.results || [];
      setTrending(trend);
      setPopular(popularRes.data.results || []);
      setTopRated(ratedRes.data.results || []);
      setHero(trend[0] || popularRes.data.results?.[0] || null);
    } catch (err) {
      setError("Unable to load movies. Check your TMDB API key and connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMovies();
  }, []);

  if (loading) return <Loading text="Discovering movies..." />;
  if (error) return <ErrorMessage message={error} onRetry={loadMovies} />;

  return (
    <>
      {hero && (
        <section className="relative min-h-[620px] overflow-hidden">
          <img
            src={backdropUrl(hero.backdrop_path)}
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center opacity-60"
          />
          <div className="hero-overlay absolute inset-0" />
          <div className="relative mx-auto flex min-h-[620px] max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-red-400">
                <TrendingUp size={14} />
                Trending this week
              </div>
              <h1 className="text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl">
                {hero.title}
              </h1>
              <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-zinc-300">
                <span className="flex items-center gap-1.5 text-yellow-400">
                  <Star size={16} className="fill-current" />
                  {hero.vote_average?.toFixed(1)}
                </span>
                <span>{hero.release_date?.slice(0, 4) || "N/A"}</span>
                <span className="rounded bg-white/10 px-2 py-1">Movie</span>
              </div>
              <p className="mt-5 line-clamp-3 max-w-xl text-sm leading-7 text-zinc-300 sm:text-base">
                {hero.overview}
              </p>
              <Link
                to={`/movie/${hero.id}`}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-red-500 px-6 py-3 font-bold shadow-lg shadow-red-950/40 transition hover:-translate-y-0.5 hover:bg-red-400"
              >
                <Play size={18} className="fill-current" />
                View Details
              </Link>
            </div>
          </div>
        </section>
      )}

      <div id="trending">
        <Section title="Trending" subtitle="What everyone is watching right now.">
          <MovieGrid movies={trending.slice(0, 12)} />
        </Section>
      </div>

      <div id="popular">
        <Section title="Popular Movies" subtitle="The biggest movies on TMDB.">
          <MovieGrid movies={popular.slice(0, 12)} />
        </Section>
      </div>

      <div id="top-rated">
        <Section title="Top Rated" subtitle="Highest-rated movies from the community.">
          <MovieGrid movies={topRated.slice(0, 12)} />
        </Section>
      </div>
    </>
  );
}