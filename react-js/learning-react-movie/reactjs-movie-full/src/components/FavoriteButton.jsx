import { useFavorites } from "../context/FavoritesContext.js";

// withText = true untuk tombol besar di halaman detail
export default function FavoriteButton({ movie, withText = false, className = "" }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(movie.id);
  const label = active ? "Hapus dari favorit" : "Tambah ke favorit";

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(movie)}
      aria-pressed={active}
      aria-label={withText ? undefined : `${label}: ${movie.title}`}
      className={`flex items-center gap-2 rounded border border-line bg-ink/85 font-bold hover:border-bulb ${
        withText ? "px-4 py-2" : "p-2"
      } ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        aria-hidden="true"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        className={active ? "text-bulb" : "text-paper"}
      >
        <path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6C19 16.5 12 21 12 21z" />
      </svg>
      {withText && label}
    </button>
  );
}
