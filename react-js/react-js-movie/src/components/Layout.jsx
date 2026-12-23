import Navbar from "./Navbar.jsx";

// children = apa pun yang ditulis di antara <Layout> dan </Layout>
export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        {children}
      </main>

      <footer className="border-t border-line px-4 py-6 text-center text-sm text-dim">
        Data film dari TMDB. Website ini memakai TMDB API, tetapi tidak didukung atau disertifikasi
        oleh TMDB.
      </footer>
    </div>
  );
}