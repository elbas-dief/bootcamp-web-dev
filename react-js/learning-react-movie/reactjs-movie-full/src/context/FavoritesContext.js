import { createContext, useContext } from "react";

// Wadah data favorit yang bisa dibaca component mana pun
export const FavoritesContext = createContext(null);

// Cara singkat memakai FavoritesContext dari component
export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites harus dipakai di dalam <FavoritesProvider>");
  }
  return context;
}
