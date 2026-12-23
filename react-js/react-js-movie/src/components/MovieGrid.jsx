import MovieCard from "./MovieCard.jsx";

const gridClass = "grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5";

export default function MovieGrid({ movies = [], loading = false }) {
  // Saat loading, tampilkan 10 kotak abu-abu seukuran poster
  if (loading) {
    return (
      <div className={gridClass} aria-busy="true" aria-label="Memuat film"> // ?
        {Array.from({ length: 10 }, (_, index) => (
          <div key={index} className="aspect-[2/3] animate-pulse rounded bg-panel" />
        ))}
      </div>
    );
  }

  return (
    <div className={gridClass}>
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}