import { useNavigate, useParams } from "react-router-dom";
import FavoriteButton from "../components/FavoriteButton.jsx";
import StatusMessage from "../components/StatusMessage.jsx";
import useFetch from "../hooks/useFetch.js";
import { imageUrl, movieDetailUrl } from "../api/tmdb.js";
import { formatRating, formatRuntime, formatYear } from "../utils/format.js";

export default function MovieDetailPage() {
  // [A] Ambil :id dari URL /movie/:id
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: movie, loading, error, retry } = useFetch(movieDetailUrl(id));

  // [B] Kembali ke halaman sebelumnya. Kalau halaman ini dibuka langsung, ke beranda.
  function goBack() {
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate("/");
  }

  const backButton = (
    <button type="button" onClick={goBack} className="mb-6 text-sm font-bold text-dim hover:text-paper">
      ← Kembali
    </button>
  );

  if (error) {
    return (
      <div>
        {backButton}
        <StatusMessage title="Gagal memuat film" message={error}>
          <button
            type="button"
            onClick={retry}
            className="rounded bg-bulb px-5 py-2 font-bold text-ink hover:bg-paper"
          >
            Coba lagi
          </button>
        </StatusMessage>
      </div>
    );
  }

  // [C] Selama loading, atau data lama dari film sebelumnya masih tersimpan
  if (loading || !movie || String(movie.id) !== id) {
    return (
      <div>
        {backButton}
        <div className="flex animate-pulse flex-col gap-8 md:flex-row" aria-busy="true">
          <div className="aspect-[2/3] w-full max-w-64 rounded bg-panel" />
          <div className="flex-1 space-y-4">
            <div className="h-12 w-2/3 rounded bg-panel" />
            <div className="h-4 w-1/3 rounded bg-panel" />
            <div className="h-28 rounded bg-panel" />
          </div>
        </div>
      </div>
    );
  }

  // [D] Siapkan data turunan
  const poster = imageUrl(movie.poster_path);
  const backdrop = imageUrl(movie.backdrop_path, "w1280");
  const cast = movie.credits?.cast.slice(0, 10) ?? [];
  const trailer = movie.videos?.results.find(
    (video) => video.site === "YouTube" && video.type === "Trailer",
  );

  return (
    <div>
      <title>{`${movie.title} | Layar`}</title>
      {backButton}

      {backdrop && (
        <img
          src={backdrop}
          alt=""
          className="mb-8 aspect-[21/9] w-full rounded object-cover opacity-70"
        />
      )}

      <div className="flex flex-col gap-8 md:flex-row">
        {poster ? (
          <img
            src={poster}
            alt={`Poster ${movie.title}`}
            className="w-full max-w-64 self-start rounded ring-1 ring-line"
          />
        ) : (
          <div className="flex aspect-[2/3] w-full max-w-64 items-center justify-center rounded bg-panel text-dim">
            Poster belum ada
          </div>
        )}

        <div className="flex-1 space-y-5">
          <div>
            <h1 className="font-display text-5xl font-extrabold leading-none md:text-6xl">
              {movie.title}
            </h1>
            {movie.tagline && <p className="mt-2 italic text-dim">{movie.tagline}</p>}
          </div>

          <dl className="flex flex-wrap gap-x-8 gap-y-2">
            <div>
              <dt className="text-sm text-dim">Rating</dt>
              <dd className="font-bold text-bulb">★ {formatRating(movie.vote_average)}</dd>
            </div>
            <div>
              <dt className="text-sm text-dim">Tahun</dt>
              <dd className="font-bold">{formatYear(movie.release_date)}</dd>
            </div>
            <div>
              <dt className="text-sm text-dim">Durasi</dt>
              <dd className="font-bold">{formatRuntime(movie.runtime)}</dd>
            </div>
          </dl>

          <ul className="flex flex-wrap gap-2">
            {movie.genres.map((genre) => (
              <li key={genre.id} className="rounded border border-line px-3 py-1 text-sm">
                {genre.name}
              </li>
            ))}
          </ul>

          <p className="max-w-2xl leading-relaxed">
            {movie.overview || "Sinopsis film ini belum tersedia di TMDB."}
          </p>

          <div className="flex flex-wrap gap-3">
            <FavoriteButton movie={movie} withText />
            {trailer && (
              <a
                href={`https://www.youtube.com/watch?v=${trailer.key}`}
                target="_blank"
                rel="noreferrer"
                className="rounded bg-bulb px-4 py-2 font-bold text-ink hover:bg-paper"
              >
                Tonton trailer di YouTube
              </a>
            )}
          </div>
        </div>
      </div>

      {cast.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 font-display text-3xl font-bold">Pemeran</h2>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {cast.map((person) => {
              const photo = imageUrl(person.profile_path, "w185");
              return (
                <li key={person.credit_id} className="flex items-center gap-3">
                  {photo ? (
                    <img
                      src={photo}
                      alt={person.name}
                      loading="lazy"
                      className="h-14 w-14 shrink-0 rounded object-cover"
                    />
                  ) : (
                    <div className="h-14 w-14 shrink-0 rounded bg-panel" />
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold">{person.name}</p>
                    <p className="truncate text-sm text-dim">{person.character}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
