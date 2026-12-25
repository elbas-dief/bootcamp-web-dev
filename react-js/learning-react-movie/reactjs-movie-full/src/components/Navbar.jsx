import { Link, NavLink } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext.js";

// Class link menu. isActive = true kalau link ini halaman yang sedang dibuka.
function linkClass({ isActive }) {
  return isActive
    ? "border-b-2 border-bulb pb-1 text-paper"
    : "border-b-2 border-transparent pb-1 text-dim hover:text-paper";
}

export default function Navbar() {
  const { favorites } = useFavorites();

  return (
    <header className="border-b border-line">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="font-display text-3xl font-extrabold tracking-wide text-bulb">
          Layar
        </Link>

        <div className="flex items-center gap-6 font-bold">
          <NavLink to="/" end className={linkClass}>
            Beranda
          </NavLink>
          <NavLink to="/favorites" className={linkClass}>
            Favorit ({favorites.length})
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
