// Semua alamat TMDB dirakit di file ini.
// Component cukup memanggil fungsi di sini tanpa perlu tahu URL lengkapnya.

const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

// TMDB hanya melayani sampai halaman 500
export const MAX_PAGES = 500;

if (!API_KEY) {
  console.warn("VITE_TMDB_API_KEY kosong. Isi file .env, lalu jalankan ulang npm run dev.");
}

// Gabungkan BASE_URL + path + api_key + parameter lain.
// Parameter yang kosong tidak ikut dikirim.
function buildUrl(path, params = {}) {
  const url = new URL(BASE_URL + path);
  url.searchParams.set("api_key", API_KEY ?? "");
  url.searchParams.set("language", "en-US");

  for (const [key, value] of Object.entries(params)) {
    if (value !== "" && value !== null && value !== undefined) {
      url.searchParams.set(key, value);
    }
  }

  return url.toString();
}

// Parameter TMDB untuk setiap pilihan urutan.
// vote_count.gte = jumlah suara minimal, supaya film yang hampir tidak dinilai orang tidak ikut
const SORT_PARAMS = {
  popular: { sort_by: "popularity.desc" },
  rating: { sort_by: "vote_average.desc", "vote_count.gte": 200 },
  latest: { sort_by: "primary_release_date.desc", "vote_count.gte": 10 },
  oldest: { sort_by: "primary_release_date.asc" },
};

// Daftar film dengan filter kategori, tahun, dan urutan. Semua filter boleh kosong.
export function discoverMoviesUrl({ page = 1, genre = "", year = "", sort = "" } = {}) {
  const today = new Date().toISOString().slice(0, 10); // contoh "2026-12-23"
  const from = year ? `${year}-01-01` : "";
  let until = year ? `${year}-12-31` : "";

  // Urutan terbaru: jangan ikutkan film yang belum rilis
  if (sort === "latest" && (until === "" || until > today)) {
    until = today;
  }

  return buildUrl("/discover/movie", {
    page,
    with_genres: genre,
    "primary_release_date.gte": from,
    "primary_release_date.lte": until,
    ...SORT_PARAMS[sort || "popular"],
  });
}

// Cari film berdasarkan judul
export function searchMoviesUrl({ query, page = 1 }) {
  return buildUrl("/search/movie", { query, page });
}

// Daftar semua kategori (genre) film
export function genresUrl() {
  return buildUrl("/genre/movie/list");
}

// Detail satu film, sekalian pemeran (credits) dan video
export function movieDetailUrl(id) {
  return buildUrl(`/movie/${id}`, { append_to_response: "credits,videos" });
}

// TMDB hanya memberi potongan path gambar, misalnya "/abc.jpg".
// Fungsi ini menyusun URL gambar lengkap. Kalau path kosong, hasilnya null.
export function imageUrl(path, size = "w500") {
  return path ? `${IMAGE_URL}/${size}${path}` : null;
}
