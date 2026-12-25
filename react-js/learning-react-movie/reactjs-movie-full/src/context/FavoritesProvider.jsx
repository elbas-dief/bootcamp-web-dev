import { FavoritesContext } from "./FavoritesContext.js";
import useLocalStorage from "../hooks/useLocalStorage.js";

export default function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage("favorites", []);

  function isFavorite(id) {
    return favorites.some((movie) => movie.id === id);
  }

  function toggleFavorite(movie) {
    if (isFavorite(movie.id)) {
      setFavorites(favorites.filter((item) => item.id !== movie.id));
    } else {
      // Simpan field yang dibutuhkan MovieCard saja
      const { id, title, poster_path, release_date, vote_average } = movie;
      setFavorites([...favorites, { id, title, poster_path, release_date, vote_average }]);
    }
  }

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}
