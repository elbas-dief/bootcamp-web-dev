import { formatRating, formatYear } from "../utils/format.js";

// movie = satu objek film, contoh { id, title, poster_path, release_date, vote_average }
export default function MovieCard({ movie }) {
  const poster = movie.poster_path ? `https://image.tmdb.org/t/p/w342${movie.poster_path}` : null;

  return (
    <article className="group relative">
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
    </article>
  );
}