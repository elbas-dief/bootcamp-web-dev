import { useSearchParams } from "react-router-dom";
import SearchBar from "../components/SearchBar.jsx";
import FilterBar from "../components/FilterBar.jsx";
import MovieGrid from "../components/MovieGrid.jsx";
import Pagination from "../components/Pagination.jsx";
import StatusMessage from "../components/StatusMessage.jsx";
import useFetch from "../hooks/useFetch.js";
import useDebounce from "../hooks/useDebounce.js";
import { MAX_PAGES, discoverMoviesUrl, genresUrl, searchMoviesUrl } from "../api/tmdb.js";
import { SORT_OPTIONS } from "../utils/filters.js";

export default function HomePage() {
  // [A] Baca keadaan halaman dari URL, contoh /?genre=28&year=2020&page=2
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const genre = searchParams.get("genre") ?? "";
  const year = searchParams.get("year") ?? "";
  const sort = searchParams.get("sort") ?? "";
  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  // [B] Kata kunci yang dikirim ke TMDB ditunda 500 ms (debounce)
  const debouncedQ = useDebounce(q, 500);
  const query = q.trim() === "" ? "" : debouncedQ.trim();

  // [C] Daftar kategori untuk dropdown
  const { data: genreData } = useFetch(genresUrl());
  const genres = genreData?.genres ?? [];

  // [D] Ada kata kunci: pakai endpoint search. Tidak ada: pakai discover dengan filter.
  const url = query
    ? searchMoviesUrl({ query, page })
    : discoverMoviesUrl({ genre, year, sort, page });
  const { data, loading, error, retry } = useFetch(url);

  const movies = data?.results ?? [];
  const totalPages = Math.min(data?.total_pages ?? 1, MAX_PAGES);

  // [E] Empat cara mengubah URL
  function handleSearch(text) {
    const next = new URLSearchParams(); // mulai kosong: filter dan page ikut terhapus
    if (text) next.set("q", text);
    setSearchParams(next, { replace: true });
  }

  function handleFilter(name, value) {
    const next = new URLSearchParams(searchParams); // salin filter lain yang sudah dipilih
    next.delete("q");
    next.delete("page");
    if (value) next.set(name, value);
    else next.delete(name);
    setSearchParams(next);
  }

  function handleReset() {
    setSearchParams({});
  }

  function handlePageChange(newPage) {
    const next = new URLSearchParams(searchParams); // salin kata kunci dan filter
    next.set("page", newPage);
    setSearchParams(next);
    window.scrollTo({ top: 0 });
  }

  // [F] Judul halaman mengikuti apa yang sedang ditampilkan
  const genreName = genres.find((item) => String(item.id) === genre)?.name;
  const sortOption = SORT_OPTIONS.find((item) => item.value === sort) ?? SORT_OPTIONS[0];
  let heading = sortOption.heading;
  if (genreName) heading += ` kategori ${genreName}`;
  if (year) heading += ` tahun ${year}`;
  if (query) heading = `Hasil pencarian "${query}"`;

  return (
    <div className="space-y-8">
      <title>{`${heading} | Layar`}</title>

      <div className="space-y-4">
        <SearchBar value={q} onChange={handleSearch} />
        <FilterBar
          genres={genres}
          genre={genre}
          year={year}
          sort={sort}
          onChange={handleFilter}
          onReset={handleReset}
        />
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
        <h1 className="font-display text-4xl font-extrabold leading-none md:text-5xl">{heading}</h1>
        {data && !loading && (
          <p className="text-sm text-dim">{data.total_results.toLocaleString("id-ID")} film</p>
        )}
      </div>

      {/* [G] Pilih tampilan sesuai keadaan: error, loading, kosong, atau ada data */}
      {error ? (
        <StatusMessage title="Gagal memuat film" message={error}>
          <button
            type="button"
            onClick={retry}
            className="rounded bg-bulb px-5 py-2 font-bold text-ink hover:bg-paper"
          >
            Coba lagi
          </button>
        </StatusMessage>
      ) : loading ? (
        <MovieGrid loading />
      ) : movies.length === 0 ? (
        <StatusMessage
          title="Film tidak ditemukan"
          message={
            query
              ? `Tidak ada film yang cocok dengan "${query}". Coba judul lain.`
              : "Tidak ada film yang cocok dengan filter ini. Coba ubah kategori atau tahunnya."
          }
        >
          <button
            type="button"
            onClick={handleReset}
            className="rounded bg-bulb px-5 py-2 font-bold text-ink hover:bg-paper"
          >
            {query ? "Hapus pencarian" : "Reset filter"}
          </button>
        </StatusMessage>
      ) : (
        <>
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            label="Pindah halaman atas"
          />
          <MovieGrid movies={movies} />
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            label="Pindah halaman bawah"
          />
        </>
      )}
    </div>
  );
}
