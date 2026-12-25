import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar.jsx";

export default function Layout() {
  const { pathname } = useLocation();

  // Pindah halaman (misalnya dari beranda ke detail) -> mulai dari paling atas
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      {/* Outlet = tempat halaman yang cocok dengan URL ditampilkan */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-line px-4 py-6 text-center text-sm text-dim">
        Data film dari TMDB. Website ini memakai TMDB API, tetapi tidak didukung atau disertifikasi
        oleh TMDB.
      </footer>
    </div>
  );
}
