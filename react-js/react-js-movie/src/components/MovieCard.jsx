import { formatRating, formatYear } from "../utils/format.js";

// movie = satu objek film, contoh { id, title, poster_path, release_date, vote_average }
export default function MovieCard({ movie }) {
  const poster = movie.poster_path ? `https://image.tmdb.org/t/p/w342${movie.poster_path}` : null;

  return (
    <article className="relative group">
      <div className="aspect-[2/3] overflow-hidden rounded bg-panel ring-1 ring-line group-hover:ring-2 group-hover:ring-bulb">
        {poster ? (
          <img
            src={poster}
            alt={`Poster ${movie.title}`}
            loading="lazy"
            className="object-cover w-full h-full"
          />
        ) : (
          <div className="flex items-center justify-center h-full p-4 text-sm text-center text-dim">
            Poster belum ada
          </div>
        )}
      </div>
      <h3 className="mt-2 font-bold leading-snug line-clamp-2">{movie.title}</h3>
      <p className="flex gap-3 mt-1 text-sm text-dim">
        <span>{formatYear(movie.release_date)}</span>
        <span className="text-bulb">★ {formatRating(movie.vote_average)}</span>
      </p>
    </article>
  );
}