import { Link } from "react-router-dom";
import MovieGrid from "../components/MovieGrid.jsx";
import StatusMessage from "../components/StatusMessage.jsx";
import { useFavorites } from "../context/FavoritesContext.js";

export default function FavoritesPage() {
  const { favorites } = useFavorites();

  return (
    <div className="space-y-8">
      <title>Favorit | Layar</title>

      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
        <h1 className="font-display text-5xl font-extrabold leading-none">Favorit saya</h1>
        <p className="text-sm text-dim">{favorites.length} film</p>
      </div>

      {favorites.length === 0 ? (
        <StatusMessage
          title="Belum ada favorit"
          message="Tekan ikon hati di poster film untuk menyimpannya di sini."
        >
          <Link to="/" className="rounded bg-bulb px-5 py-2 font-bold text-ink hover:bg-paper">
            Cari film
          </Link>
        </StatusMessage>
      ) : (
        <MovieGrid movies={favorites} />
      )}
    </div>
  );
}
