import { useState } from "react";
import Layout from "./components/Layout.jsx";
import MovieGrid from "./components/MovieGrid.jsx";

const dummyMovies = [
  { id: 1, title: "Film Contoh Satu", poster_path: null, release_date: "2024-03-01", vote_average: 7.8 },
  { id: 2, title: "Film Contoh Dua", poster_path: null, release_date: "2023-11-17", vote_average: 6.4 },
  { id: 3, title: "Film Contoh Tiga", poster_path: null, release_date: "", vote_average: 0 },
  { id: 4, title: "Petualangan Empat", poster_path: null, release_date: "2022-06-10", vote_average: 8.2 },
  { id: 5, title: "Misteri Lima", poster_path: null, release_date: "2021-01-22", vote_average: 5.9 },
];

export default function App() {
  // [A] Dua state: teks pencarian dan status tombol
  const [keyword, setKeyword] = useState("");
  const [onlyGood, setOnlyGood] = useState(false);

  // [B] Data turunan: dihitung ulang dari state setiap render
  const shownMovies = dummyMovies.filter((movie) => {
    const matchTitle = movie.title.toLowerCase().includes(keyword.toLowerCase());
    const matchRating = onlyGood ? movie.vote_average >= 7 : true;
    return matchTitle && matchRating;
  });

  return (
    <Layout>
      <h1 className="text-5xl font-extrabold font-display">Latihan state</h1>

      <div className="flex flex-wrap items-center gap-4 mt-6">
        {/* [C] Controlled input: nilainya selalu dari state */}
        <input
          type="text"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          placeholder="Ketik judul"
          className="px-3 py-2 border rounded border-line bg-panel"
        />

        {/* [D] Event klik membalik nilai true/false */}
        <button
          type="button"
          onClick={() => setOnlyGood(!onlyGood)}
          className="px-3 py-2 font-bold border rounded border-line hover:border-bulb"
        >
          {onlyGood ? "Tampilkan semua" : "Hanya rating 7 ke atas"}
        </button>

        <p className="text-dim">{shownMovies.length} film</p>
      </div>

      <div className="mt-6">
        <MovieGrid movies={shownMovies} />
      </div>
    </Layout>
  );
}