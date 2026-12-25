import { Link } from "react-router-dom";
import FavoriteButton from "./FavoriteButton.jsx";
import { imageUrl } from "../api/tmdb.js";
import { formatRating, formatYear } from "../utils/format.js";

export default function MovieCard({ movie }) {
  const poster = imageUrl(movie.poster_path, "w342");

  return (
    <article className="group relative">
      <Link to={`/movie/${movie.id}`} className="block rounded">
        <div className="aspect-[2/3] overflow-hidden rounded bg-panel ring-1 ring-line group-hover:ring-2 group-hover:ring-bulb">
          {poster ? (
            <img
              src={poster}
              alt={`Poster ${movie.title}`}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-4 text-center text-sm text-dim">
              Poster belum ada
            </div>
          )}
        </div>
        <h3 className="mt-2 line-clamp-2 font-bold leading-snug">{movie.title}</h3>
        <p className="mt-1 flex gap-3 text-sm text-dim">
          <span>{formatYear(movie.release_date)}</span>
          <span className="text-bulb">★ {formatRating(movie.vote_average)}</span>
        </p>
      </Link>

      {/* Tombol favorit sengaja di luar Link: tombol di dalam link tidak valid di HTML */}
      <FavoriteButton movie={movie} className="absolute right-2 top-2" />
    </article>
  );
}
