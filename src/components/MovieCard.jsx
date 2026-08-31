import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { posterUrl } from "../utils/image";

export default function MovieCard({ movie }) {
  const year = movie.release_date?.slice(0, 4) || "N/A";
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A";

  return (
    <Link
      to={`/movie/${movie.id}`}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/70 shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-2 hover:border-red-500/40 hover:shadow-red-950/30"
    >
      <div className="card-shine relative aspect-[2/3] overflow-hidden">
        <img
          src={posterUrl(movie.poster_path)}
          alt={movie.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
        <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-xs font-bold backdrop-blur">
          <Star size={13} className="fill-yellow-400 text-yellow-400" />
          {rating}
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="line-clamp-2 font-bold text-white transition group-hover:text-red-400">
            {movie.title}
          </h3>
          <p className="mt-1 text-xs text-zinc-400">{year}</p>
        </div>
      </div>
    </Link>
  );
}