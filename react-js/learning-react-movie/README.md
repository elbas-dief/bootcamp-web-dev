# Panduan Membangun Website Film dengan React dan TMDB

Panduan ini berisi langkah membangun **Layar**, website film yang datanya diambil dari TMDB, dari folder kosong sampai jadi. Teori React ada di file terpisah: [reactjs-teori.md](reactjs-teori.md). Di akhir panduan website kamu punya:

- daftar film populer dari TMDB
- pencarian judul film
- filter kategori (genre), tahun rilis, dan urutan (populer, rating tertinggi, terbaru, terlama)
- pagination (pindah halaman daftar film)
- halaman detail film
- daftar favorit yang tetap tersimpan walau browser ditutup

Stack yang dipakai: **React 19 + Vite**, **Tailwind CSS v4**, **React Router 7**, dan **TMDB API**.

Ada dua folder di samping file ini:

| Folder | Isi | Dipakai untuk |
|---|---|---|
| `reactjs-movie-learn/` | Kosong | Tempat kamu mengetik kode sambil mengikuti panduan |
| `reactjs-movie-full/` | Kode lengkap hasil akhir | Contekan kalau kodemu error dan kamu ingin membandingkan |

---

## Daftar Isi

- [Cara memakai panduan ini](#cara-memakai-panduan-ini)
- [Step 1: Gambaran project yang akan dibuat](#step-1-gambaran-project-yang-akan-dibuat)
  - [1.1 Halaman dan fitur](#11-halaman-dan-fitur)
  - [1.2 Struktur folder akhir](#12-struktur-folder-akhir)
  - [1.3 Urutan pengerjaan](#13-urutan-pengerjaan)
  - [1.4 Alur data](#14-alur-data)
  - [1.5 Alat yang kita pakai di project ini](#15-alat-yang-kita-pakai-di-project-ini)
- [Step 2: Setup project](#step-2-setup-project)
  - [2.1 Cek Node.js](#21-cek-nodejs)
  - [2.2 Daftar TMDB dan ambil API key](#22-daftar-tmdb-dan-ambil-api-key)
  - [2.3 Buat project React dengan Vite](#23-buat-project-react-dengan-vite)
  - [2.4 Install library tambahan](#24-install-library-tambahan)
  - [2.5 Bersihkan file bawaan](#25-bersihkan-file-bawaan)
  - [2.6 Pasang Tailwind dan tema warna](#26-pasang-tailwind-dan-tema-warna)
  - [2.7 Simpan API key di file .env](#27-simpan-api-key-di-file-env)
  - [2.8 Tes pertama](#28-tes-pertama)
- [Step 3: Component Navbar dan Layout](#step-3-component-navbar-dan-layout)
  - [3.1 Component pertama: Navbar](#31-component-pertama-navbar)
  - [3.2 Component pembungkus: Layout dan children](#32-component-pembungkus-layout-dan-children)
  - [3.3 Pakai Layout di App](#33-pakai-layout-di-app)
- [Step 4: Kartu dan grid film](#step-4-kartu-dan-grid-film)
  - [4.1 Fungsi bantu format](#41-fungsi-bantu-format)
  - [4.2 Component MovieCard](#42-component-moviecard)
  - [4.3 Component MovieGrid](#43-component-moviegrid)
  - [4.4 Tampilkan data dummy](#44-tampilkan-data-dummy)
- [Step 5: Latihan state dan event](#step-5-latihan-state-dan-event)
  - [5.1 Filter data dummy](#51-filter-data-dummy)
- [Step 6: Ambil data dari TMDB](#step-6-ambil-data-dari-tmdb)
  - [6.1 File API: tmdb.js](#61-file-api-tmdbjs)
  - [6.2 Tes fetch mentah di Console](#62-tes-fetch-mentah-di-console)
  - [6.3 Custom hook useFetch](#63-custom-hook-usefetch)
  - [6.4 Kotak pesan StatusMessage](#64-kotak-pesan-statusmessage)
  - [6.5 Tampilkan film asli](#65-tampilkan-film-asli)
- [Step 7: Routing banyak halaman](#step-7-routing-banyak-halaman)
  - [7.1 Pasang BrowserRouter](#71-pasang-browserrouter)
  - [7.2 Layout dengan Outlet](#72-layout-dengan-outlet)
  - [7.3 Navbar dengan NavLink](#73-navbar-dengan-navlink)
  - [7.4 Kartu film jadi link](#74-kartu-film-jadi-link)
  - [7.5 Buat empat halaman](#75-buat-empat-halaman)
  - [7.6 Daftarkan route di App](#76-daftarkan-route-di-app)
- [Step 8: Fitur search](#step-8-fitur-search)
  - [8.1 Hook useDebounce](#81-hook-usedebounce)
  - [8.2 Component SearchBar](#82-component-searchbar)
  - [8.3 HomePage dengan search](#83-homepage-dengan-search)
- [Step 9: Filter kategori, tahun, dan urutan](#step-9-filter-kategori-tahun-dan-urutan)
  - [9.1 Filter yang disediakan TMDB](#91-filter-yang-disediakan-tmdb)
  - [9.2 Pilihan dropdown: filters.js](#92-pilihan-dropdown-filtersjs)
  - [9.3 Component FilterBar](#93-component-filterbar)
  - [9.4 HomePage dengan filter](#94-homepage-dengan-filter)
- [Step 10: Pagination](#step-10-pagination)
  - [10.1 Pagination di TMDB](#101-pagination-di-tmdb)
  - [10.2 Component Pagination](#102-component-pagination)
  - [10.3 HomePage versi akhir](#103-homepage-versi-akhir)
- [Step 11: Halaman detail film](#step-11-halaman-detail-film)
  - [11.1 Data detail dari TMDB](#111-data-detail-dari-tmdb)
  - [11.2 MovieDetailPage](#112-moviedetailpage)
- [Step 12: Fitur favorite](#step-12-fitur-favorite)
  - [12.1 Hook useLocalStorage](#121-hook-uselocalstorage)
  - [12.2 Context favorit](#122-context-favorit)
  - [12.3 Pasang Provider di main.jsx](#123-pasang-provider-di-mainjsx)
  - [12.4 Tombol FavoriteButton](#124-tombol-favoritebutton)
  - [12.5 Pasang tombol di kartu dan detail](#125-pasang-tombol-di-kartu-dan-detail)
  - [12.6 Jumlah favorit di Navbar](#126-jumlah-favorit-di-navbar)
  - [12.7 Halaman Favorit](#127-halaman-favorit)
- [Step 13: Cek akhir dan build](#step-13-cek-akhir-dan-build)
  - [13.1 Lint dan build](#131-lint-dan-build)
  - [13.2 Checklist fitur](#132-checklist-fitur)
  - [13.3 Tabel error umum](#133-tabel-error-umum)
  - [13.4 Latihan lanjutan](#134-latihan-lanjutan)

---

## Cara memakai panduan ini

- Kerjakan step secara berurutan. Setiap step memakai hasil step sebelumnya.
- Semua perintah terminal dijalankan di dalam folder `reactjs-movie-learn`, kecuali disebut lain.
- Tulisan **File: `src/...`** artinya: buat file itu, atau kalau sudah ada, **ganti seluruh isinya** dengan kode di bawahnya. Panduan ini sengaja selalu memberi isi file lengkap supaya kamu tidak perlu menebak baris mana yang ditambah.
- Beberapa file ditulis ulang beberapa kali (misalnya `App.jsx` dan `HomePage.jsx`). Itu disengaja: file tumbuh sedikit demi sedikit seiring fitur baru.
- Baris **Teori** di awal step berisi link ke penjelasan konsep yang dipakai. Buka kalau konsepnya masih asing.
- Di dalam kode ada penanda seperti `// [A]`. Penjelasannya ada di tabel "Bedah kode" di bawah kode.
- Setiap step punya bagian **Cek** (hal yang harus kamu lihat) dan **Kalau Error** (gejala, penyebab, solusi). Jangan lanjut sebelum semua Cek terpenuhi.
- Ketik sendiri kodenya, jangan copy-paste semua. Tangan yang mengetik ikut belajar. Copy-paste boleh untuk bagian yang panjang dan berulang seperti class Tailwind.
- Kalau mentok, bandingkan file kamu dengan file yang sama di `reactjs-movie-full/`.

---

## Step 1: Gambaran project yang akan dibuat

Sebelum mengetik, lihat dulu bentuk akhirnya. Dengan begitu setiap file yang kamu buat jelas tujuannya.

### 1.1 Halaman dan fitur

| URL | Halaman | Isi |
|---|---|---|
| `/` | Beranda | Search, dropdown filter, pagination di atas dan bawah grid, 20 film |
| `/?q=batman` | Beranda (mode search) | Hasil pencarian "batman" |
| `/?genre=27&page=2` | Beranda (mode filter) | Film kategori Horror halaman 2 |
| `/?genre=27&year=2020&sort=rating` | Beranda (filter digabung) | Film Horror tahun 2020, urut dari rating tertinggi |
| `/movie/550` | Detail film | Poster, sinopsis, rating, durasi, pemeran, tombol favorit, link trailer |
| `/favorites` | Favorit | Semua film yang sudah kamu tandai favorit |
| URL lain | 404 | Pesan "Halaman tidak ada" |

Keadaan search, filter, dan nomor halaman disimpan di **URL**. Akibatnya kalau halaman di-refresh, hasilnya tetap sama, dan tombol Back browser bekerja seperti yang user harapkan.

### 1.2 Struktur folder akhir

```
reactjs-movie-learn/
├── public/
│   └── favicon.svg              ikon kecil di tab browser
├── src/
│   ├── api/
│   │   └── tmdb.js              semua alamat (URL) TMDB dirakit di sini
│   ├── components/              potongan tampilan yang dipakai ulang
│   │   ├── FavoriteButton.jsx   tombol hati
│   │   ├── FilterBar.jsx        dropdown kategori, tahun, dan urutan
│   │   ├── Layout.jsx           kerangka halaman: navbar, isi, footer
│   │   ├── MovieCard.jsx        satu kartu film
│   │   ├── MovieGrid.jsx        grid berisi banyak MovieCard
│   │   ├── Navbar.jsx           menu atas
│   │   ├── Pagination.jsx       tombol nomor halaman
│   │   ├── SearchBar.jsx        kotak pencarian
│   │   └── StatusMessage.jsx    kotak pesan error / hasil kosong
│   ├── context/
│   │   ├── FavoritesContext.js  wadah data favorit + hook useFavorites
│   │   └── FavoritesProvider.jsx  pengelola data favorit
│   ├── hooks/                   custom hook (logika yang dipakai ulang)
│   │   ├── useDebounce.js
│   │   ├── useFetch.js
│   │   └── useLocalStorage.js
│   ├── pages/                   satu file = satu halaman
│   │   ├── FavoritesPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── MovieDetailPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── utils/
│   │   ├── filters.js           pilihan untuk dropdown tahun dan urutan
│   │   └── format.js            fungsi kecil untuk format tahun, rating, durasi
│   ├── App.jsx                  daftar route (URL -> halaman)
│   ├── index.css                Tailwind + warna dan font project
│   └── main.jsx                 titik awal aplikasi
├── .env                         API key TMDB (rahasia, tidak masuk Git)
├── .env.example                 contoh isi .env (boleh masuk Git)
├── index.html
├── package.json
└── vite.config.js
```

Pembagian foldernya berdasarkan **peran file**:

- `components/` berisi potongan tampilan yang bisa dipakai di banyak halaman.
- `pages/` berisi halaman utuh. Satu halaman = satu route.
- `hooks/` berisi logika tanpa tampilan yang dipakai ulang.
- `api/` adalah satu-satunya tempat yang tahu alamat TMDB.

### 1.3 Urutan pengerjaan

| Step | Yang dikerjakan | File yang dibuat atau diubah |
|---|---|---|
| 2 | Setup | `vite.config.js`, `index.css`, `index.html`, `.env`, `main.jsx`, `App.jsx` |
| 3 | JSX, component, children | `Navbar.jsx`, `Layout.jsx`, `App.jsx` |
| 4 | Props, list, key | `format.js`, `MovieCard.jsx`, `MovieGrid.jsx`, `App.jsx` |
| 5 | State, event, controlled input | `App.jsx` |
| 6 | useEffect, fetch, custom hook | `tmdb.js`, `useFetch.js`, `StatusMessage.jsx`, `MovieCard.jsx`, `App.jsx` |
| 7 | Routing | `main.jsx`, `Layout.jsx`, `Navbar.jsx`, `MovieCard.jsx`, 4 file di `pages/`, `App.jsx` |
| 8 | Search, debounce, state di URL | `useDebounce.js`, `SearchBar.jsx`, `HomePage.jsx` |
| 9 | Filter kategori, tahun, urutan | `filters.js`, `FilterBar.jsx`, `HomePage.jsx` |
| 10 | Pagination | `Pagination.jsx`, `HomePage.jsx` |
| 11 | useParams, halaman detail | `MovieDetailPage.jsx` |
| 12 | localStorage, Context | `useLocalStorage.js`, 2 file di `context/`, `FavoriteButton.jsx`, dan beberapa file lain |
| 13 | Lint, build, cek akhir | tidak ada file baru |

Urutannya dari yang paling sederhana (tampilan statis) ke yang paling rumit (data dibagi ke seluruh aplikasi). Fitur search, filter, dan pagination dikerjakan setelah routing karena ketiganya menyimpan keadaan di URL.

### 1.4 Alur data

Alur data saat user membuka beranda:

```
URL: /?genre=27&page=2
        │
        ▼
HomePage membaca URL (useSearchParams)  ->  genre = "27", page = 2
        │
        ▼
tmdb.js merakit alamat API  ->  https://api.themoviedb.org/3/discover/movie?with_genres=27&page=2&...
        │
        ▼
useFetch mengambil data (fetch)  ->  loading = true ... lalu data = { results: [20 film], total_pages: ... }
        │
        ▼
HomePage mengoper data ke MovieGrid (props)  ->  MovieGrid membuat 20 MovieCard
```

Saat user memilih kategori lain, yang diubah hanya **URL**. URL berubah, React render ulang `HomePage`, alamat API ikut berubah, dan `useFetch` mengambil data baru. Kamu tidak perlu menulis "kalau dropdown berubah, panggil fetch, lalu ubah grid". Data mengalir satu arah dari URL ke tampilan.

Alur data favorit:

```
klik tombol hati  ->  toggleFavorite(film)  ->  FavoritesProvider mengubah daftar favorit
                                                     │
                       ┌─────────────────────────────┼──────────────────────────┐
                       ▼                             ▼                          ▼
              disimpan ke localStorage      Navbar: "Favorit (3)"     semua tombol hati ikut berubah
```

### 1.5 Alat yang kita pakai di project ini

| Alat | Fungsi |
|---|---|
| **Node.js + npm** | Menjalankan alat development dan meng-install library |
| **Vite** | Membuat project React, menjalankan server development (`npm run dev`), dan membuat versi production (`npm run build`) |
| **Tailwind CSS v4** | Styling dengan class langsung di JSX, misalnya `className="p-4 font-bold"` |
| **React Router** | Pindah halaman sesuai URL tanpa muat ulang |
| **TMDB API** | Database film gratis. Kita ambil daftar film, genre, dan detail film dari sini |
| **oxlint** | Pemeriksa kode yang sudah disiapkan Vite. Dijalankan dengan `npm run lint` |

---

## Step 2: Setup project

**Tujuan:** project React jalan di browser, Tailwind aktif, dan API key TMDB terbaca dari `.env`.

### 2.1 Cek Node.js

Buka terminal (di VS Code: menu **Terminal > New Terminal**), lalu jalankan:

```bash
node -v
npm -v
```

Vite 8 butuh Node.js **versi 20.19 ke atas** atau **22.12 ke atas**. Kalau versimu lebih rendah atau perintah `node` tidak dikenal, download versi LTS dari https://nodejs.org, install, lalu tutup dan buka lagi terminalnya.

### 2.2 Daftar TMDB dan ambil API key

1. Buka https://www.themoviedb.org/signup lalu daftar (gratis).
2. Buka email dan klik link verifikasi. Tanpa verifikasi kamu tidak bisa meminta API key.
3. Login, klik foto profil di kanan atas, pilih **Settings**, lalu menu **API** di sebelah kiri.
4. Klik **Create** atau **Request an API Key**, pilih tipe **Developer**, lalu isi formulir. Untuk "Application URL" isi `http://localhost:5173`, untuk tujuan isi "belajar React".
5. Setelah selesai, halaman API menampilkan dua kunci. Ambil yang bernama **API Key** (32 karakter huruf dan angka). Kunci panjang bernama **API Read Access Token** tidak dipakai di panduan ini.

Simpan API key itu sementara di Notepad. Di Step 2.7 kita pindahkan ke file `.env`.

> Tampilan situs TMDB kadang berubah. Kalau menunya beda, cari tulisan "API" di halaman Settings.

### 2.3 Buat project React dengan Vite

Buka terminal di folder `reactjs-movie-learn` (folder ini harus masih kosong), lalu jalankan:

```bash
npm create vite@9 . -- --template react
```

Arti perintahnya:

| Bagian | Arti |
|---|---|
| `npm create vite@9` | Jalankan pembuat project Vite versi 9. Versinya dikunci supaya hasilnya sama dengan panduan ini |
| `.` | Buat project di folder yang sedang dibuka, bukan di folder baru |
| `-- --template react` | Pakai template React dengan JavaScript (bukan TypeScript) |

Kalau muncul pertanyaan:

- `Need to install the following packages: create-vite@9...` jawab `y` lalu Enter.
- Pertanyaan lain, pilih jawaban bawaan (tekan Enter), **kecuali** pertanyaan "Install with npm and start now?". Untuk yang ini pilih **No**, karena kita masih mau menambah library dulu.

Lalu install library bawaan template:

```bash
npm install
```

### 2.4 Install library tambahan

```bash
npm install react-router-dom@7 tailwindcss@4 @tailwindcss/vite@4
```

| Library | Fungsi |
|---|---|
| `react-router-dom` | Routing: pindah halaman sesuai URL |
| `tailwindcss` | Library CSS berbasis class |
| `@tailwindcss/vite` | Penghubung Tailwind dengan Vite |

Angka `@7` dan `@4` mengunci versi utama. Versi baru di masa depan kadang mengubah cara pakai, dan kode di panduan ini ditulis untuk versi tersebut.

### 2.5 Bersihkan file bawaan

Template Vite membawa contoh halaman yang tidak kita pakai. Hapus file dan folder ini:

- `src/App.css`
- folder `src/assets/` beserta isinya
- `public/icons.svg`

Lalu ganti ikon tab browser dengan ikon layar bioskop:

**File: `public/favicon.svg`**

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="4" fill="#18212c"/><rect x="5" y="8" width="22" height="16" rx="1" fill="none" stroke="#f4b63f" stroke-width="2.5"/><path d="M13 12.5v7l6-3.5z" fill="#f4b63f"/></svg>
```

### 2.6 Pasang Tailwind dan tema warna

**File: `vite.config.js`**

```js
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

`plugins` adalah daftar tambahan untuk Vite. `react()` membuat Vite paham JSX, `tailwindcss()` membuat Vite memproses class Tailwind.

**File: `src/index.css`**

```css
@import "tailwindcss";

/* Warna dan font milik project ini. Setelah ditulis di sini,
   kita bisa memakai class seperti bg-ink, text-bulb, font-display. */
@theme {
  --color-ink: #18212c;
  --color-panel: #222d3b;
  --color-line: #364353;
  --color-paper: #f1eadc;
  --color-dim: #a3aebb;
  --color-bulb: #f4b63f;

  --font-sans: "Atkinson Hyperlegible Next", system-ui, sans-serif;
  --font-display: "Big Shoulders", "Arial Narrow", sans-serif;
}

body {
  background-color: var(--color-ink);
  color: var(--color-paper);
  font-family: var(--font-sans);
}

/* Garis fokus yang jelas saat user pindah elemen pakai tombol Tab */
:focus-visible {
  outline: 2px solid var(--color-bulb);
  outline-offset: 2px;
}
```

**Bedah kode:**

| Bagian | Penjelasan |
|---|---|
| `@import "tailwindcss";` | Mengaktifkan Tailwind. Di Tailwind v4 cukup satu baris ini, tidak perlu file `tailwind.config.js` |
| `@theme { ... }` | Mendaftarkan warna dan font sendiri. `--color-bulb` otomatis menjadi class `bg-bulb`, `text-bulb`, `border-bulb`, `ring-bulb` |
| Nama warna | `ink` = latar gelap seperti ruang bioskop, `panel` = latar kotak, `line` = garis, `paper` = teks utama, `dim` = teks redup, `bulb` = kuning lampu papan bioskop untuk aksen |
| `--font-display` | Font tinggi dan ramping untuk judul, mirip huruf papan nama bioskop. Dipakai lewat class `font-display` |
| `--font-sans` | Font isi yang dirancang supaya mudah dibaca. Menjadi font bawaan seluruh halaman |
| `:focus-visible` | Garis kuning di sekitar tombol atau link saat user memakai keyboard. User yang tidak memakai mouse jadi tahu posisi fokusnya |

Font di atas diambil dari Google Fonts. Pasang link-nya di `index.html`:

**File: `index.html`**

```html
<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;700&family=Big+Shoulders:wght@700;800&display=swap"
      rel="stylesheet"
    />
    <title>Layar</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

Perhatikan `<div id="root"></div>`. Div kosong ini adalah tempat React menaruh seluruh aplikasi. `<script ... src="/src/main.jsx">` adalah file JavaScript pertama yang dijalankan.

### 2.7 Simpan API key di file .env

Buat dua file di **root project** (sejajar dengan `package.json`, bukan di dalam `src/`).

**File: `.env`**

```
VITE_TMDB_API_KEY=
```

Tempel API key kamu langsung setelah tanda `=`, misalnya `VITE_TMDB_API_KEY=a1b2c3d4...`. Aturannya:

| Aturan | Salah | Benar |
|---|---|---|
| Nama diawali `VITE_` | `TMDB_API_KEY=abc` | `VITE_TMDB_API_KEY=abc` |
| Tanpa spasi di sekitar `=` | `VITE_TMDB_API_KEY = abc` | `VITE_TMDB_API_KEY=abc` |
| Tanpa tanda kutip | `VITE_TMDB_API_KEY="abc"` | `VITE_TMDB_API_KEY=abc` |

**File: `.env.example`**

```
VITE_TMDB_API_KEY=isi_api_key_tmdb_kamu
```

`.env.example` adalah contoh untuk orang lain yang meng-clone project kamu, supaya mereka tahu variabel apa yang harus diisi. Isinya bukan key asli.

Supaya `.env` tidak ikut ter-upload ke GitHub, buka `.gitignore` lalu tambahkan baris ini di paling bawah:

**Tambahkan di paling bawah `.gitignore`:**

```
# File rahasia berisi API key
.env
```

Dua hal yang perlu kamu tahu soal `.env` di Vite:

1. Vite hanya meneruskan variabel yang diawali `VITE_` ke kode browser. Ini pengaman supaya variabel lain tidak bocor tanpa sengaja.
2. Variabel `VITE_` **tetap bisa dilihat** siapa pun yang membuka website kamu (misalnya lewat tab Network di DevTools), karena kode React berjalan di browser user. `.env` mencegah key masuk ke Git, tapi tidak menyembunyikannya dari pengunjung. Untuk API key TMDB yang gratis ini tidak masalah. Untuk key yang berhubungan dengan uang atau data pribadi, key harus disimpan di backend.

### 2.8 Tes pertama

**File: `src/main.jsx`**

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

| Baris | Penjelasan |
|---|---|
| `createRoot(document.getElementById("root"))` | Ambil `<div id="root">` dari `index.html` dan jadikan tempat aplikasi React |
| `.render(<App />)` | Tampilkan component `App` di dalamnya |
| `<StrictMode>` | Mode pemeriksaan saat development. Effect dijalankan dua kali untuk memancing bug. Tidak berpengaruh di versi production |
| `import "./index.css"` | Memuat CSS (termasuk Tailwind) ke seluruh aplikasi |

**File: `src/App.jsx`**

```jsx
export default function App() {
  const apiKeyLoaded = Boolean(import.meta.env.VITE_TMDB_API_KEY);

  return (
    <div className="p-8">
      <h1 className="font-display text-5xl font-extrabold text-bulb">Layar</h1>
      <p className="mt-4">
        API key TMDB: {apiKeyLoaded ? "sudah terbaca" : "belum terbaca, cek file .env"}
      </p>
    </div>
  );
}
```

`import.meta.env.VITE_TMDB_API_KEY` adalah cara Vite membaca isi `.env`. Kita hanya menampilkan "sudah terbaca" atau "belum terbaca", bukan isi key-nya. Jangan pernah menampilkan API key di layar.

Jalankan server development:

```bash
npm run dev
```

Buka alamat yang muncul di terminal, biasanya `http://localhost:5173`. Biarkan terminal ini tetap jalan selama kamu belajar. Setiap kali file disimpan, browser otomatis memperbarui tampilan. Untuk menghentikan server, tekan `Ctrl + C` di terminal.

**Cek:**

- [ ] Latar halaman biru gelap, tulisan "Layar" besar berwarna kuning dengan huruf tinggi ramping.
- [ ] Tertulis `API key TMDB: sudah terbaca`.
- [ ] Tab browser menampilkan ikon layar kuning dan judul "Layar".
- [ ] Console browser (tekan `F12`, tab **Console**) tidak menampilkan error merah.

**Kalau Error:**

| Gejala | Penyebab | Solusi |
|---|---|---|
| `'node' is not recognized` | Node.js belum ter-install atau terminal belum dibuka ulang | Install Node.js LTS, tutup lalu buka lagi VS Code |
| `Current directory is not empty` saat `npm create vite` | Folder `reactjs-movie-learn` tidak kosong | Pastikan terminal berada di folder yang benar dan folder itu kosong |
| `API key TMDB: belum terbaca` | Nama variabel salah atau `.env` di folder yang salah | Nama harus persis `VITE_TMDB_API_KEY`, file `.env` sejajar `package.json` |
| Sudah benar tapi tetap belum terbaca | Server belum di-restart setelah `.env` dibuat | `Ctrl + C`, lalu `npm run dev` lagi. Vite membaca `.env` hanya saat server mulai |
| Halaman putih polos, tanpa warna | Tailwind belum aktif | Cek `tailwindcss()` ada di `vite.config.js` dan `@import "tailwindcss";` ada di `index.css` |
| `Cannot find package '@tailwindcss/vite'` | Library belum ter-install | Jalankan lagi perintah di Step 2.4 |
| `Failed to resolve import "./App.css"` | Masih ada import ke file yang sudah dihapus | Pastikan `App.jsx` dan `main.jsx` sama persis dengan panduan |
| Font tetap font biasa | Internet mati atau link font salah ketik | Font hanya pemanis, aplikasi tetap jalan. Cek tag `<link>` di `index.html` |

---

## Step 3: Component Navbar dan Layout

**Tujuan:** membuat component `Navbar` dan `Layout`, lalu memakainya di `App`.

**Teori:** [Bab 3: JSX](reactjs-teori.md#bab-3-jsx), [Bab 4: Component dan props](reactjs-teori.md#bab-4-component-dan-props)

### 3.1 Component pertama: Navbar

Buat folder `src/components/`, lalu buat file:

**File: `src/components/Navbar.jsx`**

```jsx
export default function Navbar() {
  return (
    <header className="border-b border-line">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <a href="/" className="font-display text-3xl font-extrabold tracking-wide text-bulb">
          Layar
        </a>

        <div className="flex items-center gap-6 font-bold">
          <a href="/" className="text-paper">
            Beranda
          </a>
          <a href="/favorites" className="text-dim hover:text-paper">
            Favorit
          </a>
        </div>
      </nav>
    </header>
  );
}
```

**Bedah kode:**

| Bagian | Penjelasan |
|---|---|
| `export default function Navbar()` | Component adalah fungsi biasa. `export default` supaya file lain bisa meng-import-nya |
| `return ( ... )` | Yang dikembalikan adalah tampilan. Kurung `( )` dipakai karena JSX-nya lebih dari satu baris |
| `<header>` | Satu elemen induk yang membungkus semuanya |
| `mx-auto max-w-6xl` | Lebar maksimal konten 72rem dan posisinya di tengah layar |
| `flex items-center justify-between` | Logo di kiri, menu di kanan, sejajar vertikal |
| `<a href="...">` | Untuk sementara link biasa. Di Step 7 diganti dengan link React Router |

### 3.2 Component pembungkus: Layout dan children

Setiap halaman nanti punya navbar di atas dan footer di bawah. Daripada menulis ulang di setiap halaman, kita buat component pembungkus.

**File: `src/components/Layout.jsx`**

```jsx
import Navbar from "./Navbar.jsx";

// children = apa pun yang ditulis di antara <Layout> dan </Layout>
export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>

      <footer className="border-t border-line px-4 py-6 text-center text-sm text-dim">
        Data film dari TMDB. Website ini memakai TMDB API, tetapi tidak didukung atau disertifikasi
        oleh TMDB.
      </footer>
    </div>
  );
}
```

**Bedah kode:**

| Bagian | Penjelasan |
|---|---|
| `import Navbar from "./Navbar.jsx"` | Mengambil component dari file lain. `./` artinya folder yang sama |
| `<Navbar />` | Memakai component. Hasilnya sama seperti menulis seluruh isi `Navbar` di sini |
| `function Layout({ children })` | `children` adalah prop khusus berisi isi di antara tag pembuka dan penutup `<Layout>...</Layout>` |
| `{children}` | Menaruh isi tersebut di dalam `<main>` |
| `flex min-h-screen flex-col` + `flex-1` | Footer selalu berada di bawah layar walau isinya sedikit |
| Teks footer | TMDB mewajibkan website yang memakai API mereka mencantumkan atribusi seperti ini |

### 3.3 Pakai Layout di App

**File: `src/App.jsx`**

```jsx
import Layout from "./components/Layout.jsx";

export default function App() {
  const heading = "Film populer";
  const movieCount = 3;

  return (
    <Layout>
      <h1 className="font-display text-5xl font-extrabold">{heading}</h1>
      <p className="mt-2 text-dim">Ada {movieCount} film di daftar ini.</p>
    </Layout>
  );
}
```

`<h1>` dan `<p>` di antara `<Layout>` dan `</Layout>` menjadi `children` untuk `Layout`. `{heading}` dan `{movieCount}` menyisipkan nilai variabel JavaScript ke dalam tampilan.

**Cek:**

- [ ] Ada navbar dengan tulisan "Layar" kuning di kiri dan menu "Beranda", "Favorit" di kanan.
- [ ] Ada judul besar "Film populer" dan teks "Ada 3 film di daftar ini."
- [ ] Footer berisi teks atribusi TMDB berada di bagian bawah layar.
- [ ] Ubah `movieCount` jadi `5`, simpan. Teks langsung berubah tanpa refresh manual.

**Kalau Error:**

| Gejala | Penyebab | Solusi |
|---|---|---|
| `Adjacent JSX elements must be wrapped in an enclosing tag` | Mengembalikan dua elemen sejajar tanpa pembungkus | Bungkus dengan satu `<div>` atau `<>...</>` |
| `Failed to resolve import "./components/Layout.jsx"` | Nama file atau folder salah ketik | Huruf besar-kecil harus sama persis: `components/Layout.jsx` |
| Navbar tidak muncul, hanya teks polos | Menulis `<navbar />` huruf kecil | Nama component diawali huruf besar: `<Navbar />` |
| Judul muncul tapi navbar dan footer tidak | `{children}` lupa ditulis atau `App` tidak memakai `<Layout>` | Cek `Layout.jsx` punya `{children}` di dalam `<main>` |
| Class Tailwind tidak berefek, ada warning `Invalid DOM property class` | Menulis `class=` | Ganti menjadi `className=` |

---

## Step 4: Kartu dan grid film

**Tujuan:** membuat kartu film yang menerima data lewat props, lalu menampilkan banyak kartu dari sebuah array.

**Teori:** [4.2 Props](reactjs-teori.md#42-props), [Bab 5: List dan key](reactjs-teori.md#bab-5-list-dan-key)

### 4.1 Fungsi bantu format

Data dari TMDB perlu dirapikan sebelum ditampilkan: tanggal `"2024-03-01"` cukup ditampilkan tahunnya, rating `7.456` cukup satu angka di belakang koma. Fungsi kecil seperti ini kita kumpulkan di satu file supaya bisa dipakai di banyak component.

**File: `src/utils/format.js`**

```js
// "2024-03-01" -> "2024". Tanggal kosong -> "Tanpa tahun"
export function formatYear(date) {
  return date ? date.slice(0, 4) : "Tanpa tahun";
}

// 7.456 -> "7.5". Belum ada rating -> "-"
export function formatRating(value) {
  return value ? value.toFixed(1) : "-";
}

// 135 -> "2 j 15 m"
export function formatRuntime(minutes) {
  if (!minutes) return "Durasi tidak diketahui";
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return hours > 0 ? `${hours} j ${rest} m` : `${rest} m`;
}
```

File ini tidak berisi JSX, jadi ekstensinya `.js`, bukan `.jsx`. Fungsinya di-export dengan nama (`export function`), sehingga di-import dengan kurung kurawal: `import { formatYear } from "..."`.

`formatRuntime` belum dipakai sekarang. Fungsi ini dipakai di halaman detail pada Step 11.

### 4.2 Component MovieCard

Satu kartu film. Data filmnya diterima lewat props `movie`.

**File: `src/components/MovieCard.jsx`**

```jsx
import { formatRating, formatYear } from "../utils/format.js";

// movie = satu objek film, contoh { id, title, poster_path, release_date, vote_average }
export default function MovieCard({ movie }) {
  const poster = movie.poster_path ? `https://image.tmdb.org/t/p/w342${movie.poster_path}` : null;

  return (
    <article className="group relative">
      <div className="aspect-[2/3] overflow-hidden rounded bg-panel ring-1 ring-line group-hover:ring-2 group-hover:ring-bulb">
        {poster ? (
          <img
            src={poster}
            alt={`Poster ${movie.title}`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-4 text-center text-sm text-dim">
            Poster belum ada
          </div>
        )}
      </div>
      <h3 className="mt-2 line-clamp-2 font-bold leading-snug">{movie.title}</h3>
      <p className="mt-1 flex gap-3 text-sm text-dim">
        <span>{formatYear(movie.release_date)}</span>
        <span className="text-bulb">★ {formatRating(movie.vote_average)}</span>
      </p>
    </article>
  );
}
```

**Bedah kode:**

| Bagian | Penjelasan |
|---|---|
| `function MovieCard({ movie })` | Destructuring props. Sama saja dengan `function MovieCard(props)` lalu memakai `props.movie` |
| `const poster = ... ? ... : null` | TMDB hanya memberi potongan path seperti `"/abc.jpg"`. Kita gabungkan dengan alamat server gambar TMDB. Kalau film tidak punya poster, hasilnya `null` |
| `{poster ? (<img />) : (<div>...</div>)}` | Conditional rendering dengan ternary: ada poster tampilkan gambar, tidak ada tampilkan teks pengganti |
| `` alt={`Poster ${movie.title}`} `` | Template string di dalam atribut. Teks `alt` dibacakan oleh pembaca layar dan muncul kalau gambar gagal dimuat |
| `loading="lazy"` | Gambar baru diunduh saat hampir terlihat di layar. Menghemat kuota |
| `aspect-[2/3]` | Kotak dengan perbandingan lebar:tinggi 2:3, ukuran standar poster film |
| `group` dan `group-hover:ring-bulb` | Saat kartu (`group`) disorot mouse, bingkai poster berubah kuning |
| `line-clamp-2` | Judul yang panjang dipotong maksimal 2 baris |

### 4.3 Component MovieGrid

Grid yang menerima array film dan membuat satu `MovieCard` untuk setiap film.

**File: `src/components/MovieGrid.jsx`**

```jsx
import MovieCard from "./MovieCard.jsx";

const gridClass = "grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5";

export default function MovieGrid({ movies = [], loading = false }) {
  // Saat loading, tampilkan 10 kotak abu-abu seukuran poster
  if (loading) {
    return (
      <div className={gridClass} aria-busy="true" aria-label="Memuat film">
        {Array.from({ length: 10 }, (_, index) => (
          <div key={index} className="aspect-[2/3] animate-pulse rounded bg-panel" />
        ))}
      </div>
    );
  }

  return (
    <div className={gridClass}>
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}
```

**Bedah kode:**

| Bagian | Penjelasan |
|---|---|
| `{ movies = [], loading = false }` | Nilai default props. Kalau induk tidak mengirim `movies`, nilainya array kosong |
| `gridClass` | Class yang sama dipakai di dua tempat, jadi disimpan di satu variabel |
| `grid-cols-2 ... lg:grid-cols-5` | 2 kolom di HP, 3 di tablet kecil, 4 di tablet, 5 di laptop |
| `if (loading) { return ... }` | Component boleh punya beberapa `return`. Saat loading, kita kembalikan kerangka abu-abu (skeleton) |
| `Array.from({ length: 10 }, ...)` | Membuat array berisi 10 elemen. Di sini key memakai index karena kotaknya memang tidak pernah berubah urutan |
| `animate-pulse` | Animasi berkedip pelan dari Tailwind, tanda data sedang dimuat |

Prop `loading` belum dipakai sekarang. Kita pakai di Step 6 saat mengambil data dari internet.

### 4.4 Tampilkan data dummy

Sebelum memakai data asli dari TMDB, kita coba dengan data palsu (dummy) yang bentuknya sama.

**File: `src/App.jsx`**

```jsx
import Layout from "./components/Layout.jsx";
import MovieGrid from "./components/MovieGrid.jsx";

// Data palsu dengan bentuk yang sama seperti data film dari TMDB
const dummyMovies = [
  { id: 1, title: "Film Contoh Satu", poster_path: null, release_date: "2024-03-01", vote_average: 7.8 },
  { id: 2, title: "Film Contoh Dua", poster_path: null, release_date: "2023-11-17", vote_average: 6.4 },
  { id: 3, title: "Film Contoh Tiga", poster_path: null, release_date: "", vote_average: 0 },
];

export default function App() {
  return (
    <Layout>
      <h1 className="mb-8 font-display text-5xl font-extrabold">Film populer</h1>
      <MovieGrid movies={dummyMovies} />
    </Layout>
  );
}
```

Alur props-nya: `App` punya data → dikirim ke `MovieGrid` lewat prop `movies` → `MovieGrid` mengirim satu film ke setiap `MovieCard` lewat prop `movie`. Data selalu mengalir dari atas (induk) ke bawah (anak).

**Cek:**

- [ ] Tampil 3 kartu bertuliskan "Poster belum ada".
- [ ] Kartu pertama: "Film Contoh Satu", tahun 2024, rating ★ 7.8.
- [ ] Kartu ketiga: "Tanpa tahun" dan rating ★ -.
- [ ] Arahkan mouse ke kartu, bingkai poster berubah kuning.
- [ ] Kecilkan lebar browser, jumlah kolom berkurang.
- [ ] Console tidak ada warning `Each child in a list should have a unique "key" prop`.

**Kalau Error:**

| Gejala | Penyebab | Solusi |
|---|---|---|
| Warning `Each child in a list should have a unique "key" prop` | Lupa `key` di `.map()` | Tambah `key={movie.id}` di `<MovieCard />` |
| `Cannot read properties of undefined (reading 'poster_path')` | Nama prop beda antara pengirim dan penerima | `MovieGrid` mengirim `movie={movie}`, `MovieCard` menerima `{ movie }`. Harus sama persis |
| `movies.map is not a function` | Yang dikirim ke `MovieGrid` bukan array | Pastikan `movies={dummyMovies}` dan `dummyMovies` berupa array `[ ... ]` |
| `does not provide an export named 'formatYear'` | Nama fungsi salah ketik di import atau di `format.js` | Samakan nama dan pakai kurung kurawal saat import |
| Semua kartu menumpuk satu kolom | Class grid salah ketik | Cek `gridClass` di `MovieGrid.jsx` |

---

## Step 5: Latihan state dan event

**Tujuan:** mencoba `useState`, `onClick`, dan `onChange` dengan data dummy sebelum dipakai di fitur search dan favorite.

**Teori:** [Bab 6: State dan event](reactjs-teori.md#bab-6-state-dan-event)

### 5.1 Filter data dummy

**File: `src/App.jsx`**

```jsx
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
      <h1 className="font-display text-5xl font-extrabold">Latihan state</h1>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        {/* [C] Controlled input: nilainya selalu dari state */}
        <input
          type="text"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          placeholder="Ketik judul"
          className="rounded border border-line bg-panel px-3 py-2"
        />

        {/* [D] Event klik membalik nilai true/false */}
        <button
          type="button"
          onClick={() => setOnlyGood(!onlyGood)}
          className="rounded border border-line px-3 py-2 font-bold hover:border-bulb"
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
```

**Bedah kode:**

| Penanda | Penjelasan |
|---|---|
| `[A]` | `useState("")` untuk teks, `useState(false)` untuk tombol. Setiap state punya pasangan nilai dan fungsi pengubah |
| `[B]` | `filter` membuat array baru berisi film yang cocok. Tidak memakai state tambahan karena bisa dihitung dari `keyword` dan `onlyGood` |
| `[C]` | **Controlled input**: `value` diambil dari state, dan setiap ketikan memanggil `setKeyword`. Jadi isi kotak dan state selalu sama |
| `[C]` | `event.target.value` adalah teks terbaru di dalam input |
| `[D]` | `onClick` diisi **fungsi**, bukan hasil pemanggilan fungsi. Tulis `onClick={() => setOnlyGood(!onlyGood)}`, bukan `onClick={setOnlyGood(!onlyGood)}` |

Urutan kejadian saat kamu mengetik huruf "p":

```
ketik "p"  ->  onChange  ->  setKeyword("p")  ->  React render ulang App
           ->  keyword = "p"  ->  shownMovies dihitung ulang  ->  grid hanya berisi "Petualangan Empat"
```

**Cek:**

- [ ] Tampil 5 kartu dan teks "5 film".
- [ ] Ketik `contoh`, tersisa 3 kartu. Huruf besar-kecil tidak berpengaruh (`CONTOH` juga 3).
- [ ] Klik "Hanya rating 7 ke atas", tersisa 2 kartu (rating 7.8 dan 8.2), teks tombol berubah jadi "Tampilkan semua".
- [ ] Kosongkan input dan klik tombol lagi, kembali 5 kartu.

**Kalau Error:**

| Gejala | Penyebab | Solusi |
|---|---|---|
| `useState is not defined` | Lupa import | `import { useState } from "react";` di baris pertama |
| Tidak bisa mengetik di input | `value` dipasang tanpa `onChange` | Pastikan `onChange={(event) => setKeyword(event.target.value)}` ada |
| `Too many re-renders` | `onClick={setOnlyGood(!onlyGood)}` memanggil fungsi saat render | Bungkus dengan arrow function: `onClick={() => setOnlyGood(!onlyGood)}` |
| Filter tidak berubah apa-apa | Memakai `dummyMovies` di grid, bukan `shownMovies` | `<MovieGrid movies={shownMovies} />` |

---

## Step 6: Ambil data dari TMDB

**Tujuan:** mengambil daftar film populer dari TMDB, menampilkan loading, dan menangani error.

**Teori:** [Bab 7: useEffect](reactjs-teori.md#bab-7-useeffect), [8.1 Membuat hook sendiri](reactjs-teori.md#81-membuat-hook-sendiri)

### 6.1 File API: tmdb.js

Semua alamat TMDB kita rakit di satu file. Component cukup memanggil fungsi seperti `discoverMoviesUrl({ genre: 27 })` tanpa perlu tahu bentuk URL lengkapnya. Kalau suatu saat format URL berubah, cukup satu file ini yang diubah.

File ini langsung ditulis lengkap. Fungsi yang belum dipakai sekarang (search, filter, detail) akan dipakai di Step 8 sampai Step 11.

**File: `src/api/tmdb.js`**

```js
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
```

**Bedah kode:**

| Bagian | Penjelasan |
|---|---|
| `BASE_URL` | Alamat dasar semua endpoint TMDB versi 3 |
| `IMAGE_URL` | Alamat server gambar TMDB. Berbeda dari alamat API |
| `MAX_PAGES = 500` | TMDB menolak permintaan di atas halaman 500. Dipakai di Step 10 |
| `buildUrl(path, params)` | Fungsi internal (tidak di-export) yang merakit URL. `new URL()` dan `searchParams.set()` otomatis meng-encode karakter khusus, misalnya spasi di `"spider man"` |
| Cek `value !== ""` | Kalau genre kosong, parameter `with_genres` tidak ikut dikirim |
| `language: "en-US"` | Judul dan sinopsis bahasa Inggris. Sinopsis bahasa Indonesia sering kosong |
| `discoverMoviesUrl` | Endpoint `/discover/movie`: daftar film dengan filter dan urutan. Dipanggil tanpa isi, hasilnya film populer. Filternya dijelaskan di Step 9.1 |
| `SORT_PARAMS` | Pasangan nama urutan dan parameter TMDB. `...SORT_PARAMS[sort \|\| "popular"]` menyalin isi pasangan yang dipilih ke dalam objek parameter. Kalau `sort` kosong, yang dipakai `popular` |
| `searchMoviesUrl` | Endpoint `/search/movie`: cari berdasarkan judul |
| `genresUrl` | Endpoint `/genre/movie/list`: daftar id dan nama kategori |
| `movieDetailUrl` | Endpoint `/movie/{id}`. `append_to_response` meminta data pemeran dan video sekalian dalam satu request |
| `imageUrl(path, size)` | Ukuran gambar: `w185` kecil, `w342` kartu, `w500` poster besar, `w1280` gambar latar lebar |

### 6.2 Tes fetch mentah di Console

Sebelum membuat hook, kita lihat dulu bentuk data dari TMDB.

**File: `src/App.jsx`**

```jsx
import { useEffect } from "react";
import { discoverMoviesUrl } from "./api/tmdb.js";

export default function App() {
  useEffect(() => {
    fetch(discoverMoviesUrl())
      .then((res) => res.json())
      .then((data) => console.log(data));
  }, []);

  return <h1 className="p-8 text-2xl font-bold">Buka Console (F12) dan lihat datanya</h1>;
}
```

Buka browser, tekan `F12`, pilih tab **Console**. Kamu akan melihat objek seperti ini (isinya bisa berbeda):

```js
{
  page: 1,
  results: [               // 20 film per halaman
    {
      id: 1311031,
      title: "Judul Film",
      overview: "Sinopsis...",
      poster_path: "/abc123.jpg",   // potongan path, bukan URL lengkap
      release_date: "2025-06-20",
      vote_average: 7.6,
      genre_ids: [28, 12],
      // ...field lain
    },
    // ...19 film lain
  ],
  total_pages: 52000,      // jumlah halaman yang ada (TMDB hanya melayani sampai 500)
  total_results: 1040000
}
```

Buka satu objek di `results`. Nama field seperti `title`, `poster_path`, `release_date`, dan `vote_average` adalah nama yang dipakai `MovieCard`. Itu sebabnya data dummy di Step 4 dibuat dengan nama field yang sama.

Objek muncul dua kali di Console? Itu efek `StrictMode` yang menjalankan effect dua kali saat development. Normal.

Coba juga lihat tab **Network**, filter **Fetch/XHR**, lalu klik request `movie?...`. Kamu bisa melihat URL lengkap beserta parameternya.

### 6.3 Custom hook useFetch

Fetch dengan loading dan error akan dipakai di banyak halaman (beranda, daftar genre, detail). Daripada menulis ulang di setiap halaman, kita bungkus dalam **custom hook**: fungsi buatan sendiri yang namanya diawali `use` dan boleh memakai hook lain di dalamnya.

**File: `src/hooks/useFetch.js`**

```js
import { useEffect, useState } from "react";

// Ubah kode status HTTP jadi pesan yang bisa dipahami user
function errorMessage(status, body) {
  if (status === 401) {
    return "API key TMDB tidak valid. Cek VITE_TMDB_API_KEY di file .env, lalu jalankan ulang npm run dev.";
  }
  if (status === 404) {
    return "Data tidak ditemukan di TMDB.";
  }
  return body?.status_message ?? `Permintaan ke TMDB gagal (kode ${status}).`;
}

// Ambil data JSON dari url. Setiap url berubah, data diambil ulang.
export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    // Dipakai untuk membatalkan request lama kalau url sudah berganti
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(url, { signal: controller.signal });
        const json = await res.json();

        if (!res.ok) {
          throw new Error(errorMessage(res.status, json));
        }

        setData(json);
      } catch (err) {
        if (err.name === "AbortError") return; // request sengaja dibatalkan

        if (err instanceof TypeError) {
          setError("Tidak bisa terhubung ke TMDB. Cek koneksi internet kamu.");
        } else {
          setError(err.message);
        }
      }

      setLoading(false);
    }

    load();

    // Cleanup: jalan saat url berubah atau component hilang dari layar
    return () => controller.abort();
  }, [url, retryCount]);

  function retry() {
    setRetryCount((count) => count + 1);
  }

  return { data, loading, error, retry };
}
```

**Bedah kode:**

| Bagian | Penjelasan |
|---|---|
| Tiga state `data`, `loading`, `error` | Setiap request punya tiga kemungkinan keadaan: sedang dimuat, berhasil, atau gagal. Tampilan menyesuaikan keadaan ini |
| `retryCount` | Angka yang dinaikkan saat user menekan "Coba lagi". Karena ada di dependency array, perubahan angka ini memicu fetch ulang |
| `async function load()` | Fungsi `useEffect` tidak boleh `async` secara langsung, jadi kita buat fungsi async di dalamnya lalu memanggilnya |
| `res.ok` | `fetch` tidak menganggap status 401 atau 404 sebagai error. Kita cek sendiri: `ok` bernilai `true` hanya untuk status 200-299 |
| `throw new Error(...)` | Melempar error buatan sendiri supaya ditangkap `catch` di bawahnya |
| `AbortController` | Misalnya user cepat pindah dari kategori Action ke Horror. Request Action dibatalkan supaya hasilnya tidak menimpa data Horror yang lebih baru |
| `err.name === "AbortError"` | Request yang sengaja dibatalkan bukan error, jadi diabaikan |
| `err instanceof TypeError` | `fetch` melempar `TypeError` saat jaringan putus atau server tidak bisa dihubungi |
| `return () => controller.abort()` | Cleanup effect. Dijalankan sebelum effect berikutnya (url berubah) atau saat component hilang |
| `[url, retryCount]` | Effect jalan ulang setiap url atau retryCount berubah |
| `return { data, loading, error, retry }` | Component yang memakai hook ini mengambil yang dibutuhkan, contoh `const { data, loading } = useFetch(url)` |

### 6.4 Kotak pesan StatusMessage

Saat error atau hasil kosong, kita perlu kotak pesan. Component ini menerima tombol atau link lewat `children`, jadi isinya bisa berbeda-beda.

**File: `src/components/StatusMessage.jsx`**

```jsx
// Kotak pesan untuk keadaan error atau hasil kosong.
// children = tombol atau link tambahan di bawah pesan.
export default function StatusMessage({ title, message, children }) {
  return (
    <div className="rounded border border-line bg-panel px-6 py-10 text-center" role="status">
      <h2 className="font-display text-3xl font-bold">{title}</h2>
      {message && <p className="mx-auto mt-2 max-w-md text-dim">{message}</p>}
      {children && <div className="mt-6 flex justify-center">{children}</div>}
    </div>
  );
}
```

`{message && <p>...</p>}` adalah conditional rendering dengan `&&`: kalau `message` ada isinya, `<p>` ditampilkan. Kalau kosong, tidak ada yang ditampilkan.

`role="status"` membuat pembaca layar membacakan pesan ini saat muncul.

### 6.5 Tampilkan film asli

Ganti cara `MovieCard` membuat URL poster dengan fungsi `imageUrl` dari `tmdb.js`:

**File: `src/components/MovieCard.jsx`**

```jsx
import { imageUrl } from "../api/tmdb.js";
import { formatRating, formatYear } from "../utils/format.js";

export default function MovieCard({ movie }) {
  const poster = imageUrl(movie.poster_path, "w342");

  return (
    <article className="group relative">
      <div className="aspect-[2/3] overflow-hidden rounded bg-panel ring-1 ring-line group-hover:ring-2 group-hover:ring-bulb">
        {poster ? (
          <img
            src={poster}
            alt={`Poster ${movie.title}`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-4 text-center text-sm text-dim">
            Poster belum ada
          </div>
        )}
      </div>
      <h3 className="mt-2 line-clamp-2 font-bold leading-snug">{movie.title}</h3>
      <p className="mt-1 flex gap-3 text-sm text-dim">
        <span>{formatYear(movie.release_date)}</span>
        <span className="text-bulb">★ {formatRating(movie.vote_average)}</span>
      </p>
    </article>
  );
}
```

Lalu pakai `useFetch` di `App`:

**File: `src/App.jsx`**

```jsx
import Layout from "./components/Layout.jsx";
import MovieGrid from "./components/MovieGrid.jsx";
import StatusMessage from "./components/StatusMessage.jsx";
import useFetch from "./hooks/useFetch.js";
import { discoverMoviesUrl } from "./api/tmdb.js";

export default function App() {
  const { data, loading, error, retry } = useFetch(discoverMoviesUrl());
  const movies = data?.results ?? [];

  return (
    <Layout>
      <h1 className="mb-8 font-display text-5xl font-extrabold">Film populer</h1>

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
      ) : (
        <MovieGrid movies={movies} />
      )}
    </Layout>
  );
}
```

**Bedah kode:**

| Bagian | Penjelasan |
|---|---|
| `useFetch(discoverMoviesUrl())` | Panggil hook dengan URL daftar film populer halaman 1 |
| `data?.results ?? []` | `?.` (optional chaining): kalau `data` masih `null`, hasilnya `undefined` tanpa error. `??` memberi nilai cadangan array kosong |
| Ternary bertingkat | Urutan pengecekan: error dulu, lalu loading, baru tampilkan data |
| `<MovieGrid loading />` | Menulis prop tanpa nilai sama dengan `loading={true}` |

**Cek:**

- [ ] Sekilas muncul kotak abu-abu berkedip (loading), lalu 20 poster film asli.
- [ ] Setiap kartu menampilkan judul, tahun, dan rating.
- [ ] Coba ubah isi `.env` menjadi key asal (misal `VITE_TMDB_API_KEY=salah`), restart `npm run dev`. Muncul kotak "Gagal memuat film" dengan pesan API key tidak valid.
- [ ] Kembalikan key yang benar dan restart lagi. Film muncul kembali.
- [ ] Matikan Wi-Fi, klik "Coba lagi". Muncul pesan "Tidak bisa terhubung ke TMDB". Nyalakan lagi, klik "Coba lagi", film muncul.

**Kalau Error:**

| Gejala | Penyebab | Solusi |
|---|---|---|
| Pesan "API key TMDB tidak valid" | Key salah, kosong, atau pakai tanda kutip | Cek `.env` sesuai aturan Step 2.7, lalu restart server |
| Console: `VITE_TMDB_API_KEY kosong` | `.env` tidak terbaca | `.env` di root project, nama persis, restart server |
| Pesan "Tidak bisa terhubung ke TMDB" padahal internet nyala | Jaringan memblokir TMDB | Beberapa provider memblokir TMDB. Coba ganti DNS (misalnya 1.1.1.1), pakai hotspot HP, atau VPN |
| Loading terus tanpa henti | `setLoading(false)` tidak terpanggil | Cek baris `setLoading(false)` ada di dalam `load()` setelah blok `try/catch` |
| Request ke TMDB terus-menerus tanpa henti di tab Network | URL selalu berbeda setiap render, atau dependency array salah | Dependency harus `[url, retryCount]`. Jangan taruh `Date.now()` atau objek baru di URL |
| `Cannot read properties of null (reading 'results')` | Memakai `data.results` tanpa `?.` | Tulis `data?.results ?? []` |
| Gambar tidak muncul tapi judul muncul | Path gambar salah | Cek `IMAGE_URL` di `tmdb.js` persis `https://image.tmdb.org/t/p` |

---

## Step 7: Routing banyak halaman

**Tujuan:** aplikasi punya beberapa halaman (Beranda, Detail, Favorit, 404) dan bisa pindah halaman tanpa muat ulang.

**Teori:** [Bab 9: Routing](reactjs-teori.md#bab-9-routing)

### 7.1 Pasang BrowserRouter

**File: `src/main.jsx`**

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
```

`BrowserRouter` dipasang di sini, membungkus `<App />`. Semua component di dalamnya bisa memakai `Link`, `useParams`, dan hook router lain.

### 7.2 Layout dengan Outlet

Di Step 3, `Layout` menerima halaman lewat `children`. Dengan router, halaman ditaruh lewat `<Outlet />`.

**File: `src/components/Layout.jsx`**

```jsx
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
```

**Bedah kode:**

| Bagian | Penjelasan |
|---|---|
| `<Outlet />` | Diganti dengan halaman yang cocok dengan URL. Navbar dan footer tetap, hanya isi `<main>` yang berganti |
| `useLocation()` | Memberi informasi URL. `pathname` adalah bagian path, misalnya `/movie/550` |
| `useEffect(..., [pathname])` | Setiap path berubah, scroll ke paling atas. Tanpa ini, membuka detail film dari kartu di bawah grid membuat halaman detail terbuka di posisi bawah juga |

### 7.3 Navbar dengan NavLink

**File: `src/components/Navbar.jsx`**

```jsx
import { Link, NavLink } from "react-router-dom";

// Class link menu. isActive = true kalau link ini halaman yang sedang dibuka.
function linkClass({ isActive }) {
  return isActive
    ? "border-b-2 border-bulb pb-1 text-paper"
    : "border-b-2 border-transparent pb-1 text-dim hover:text-paper";
}

export default function Navbar() {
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
            Favorit
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
```

**Bedah kode:**

| Bagian | Penjelasan |
|---|---|
| `<Link to="/">` | Pengganti `<a href="/">`. Atributnya `to`, bukan `href` |
| `className={linkClass}` | `NavLink` boleh diberi fungsi sebagai `className`. React Router memanggil fungsi itu dengan `{ isActive }` |
| `linkClass` | Menu aktif diberi garis bawah kuning. Fungsinya ditulis di luar component karena tidak butuh data dari component |
| `end` di link Beranda | Tanpa `end`, link `/` dianggap aktif di semua halaman, karena setiap path diawali `/` |

### 7.4 Kartu film jadi link

**File: `src/components/MovieCard.jsx`**

```jsx
import { Link } from "react-router-dom";
import { imageUrl } from "../api/tmdb.js";
import { formatRating, formatYear } from "../utils/format.js";

export default function MovieCard({ movie }) {
  const poster = imageUrl(movie.poster_path, "w342");

  return (
    <article className="group relative">
      <Link to={`/movie/${movie.id}`} className="block rounded">
        <div className="aspect-[2/3] overflow-hidden rounded bg-panel ring-1 ring-line group-hover:ring-2 group-hover:ring-bulb">
          {poster ? (
            <img
              src={poster}
              alt={`Poster ${movie.title}`}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-4 text-center text-sm text-dim">
              Poster belum ada
            </div>
          )}
        </div>
        <h3 className="mt-2 line-clamp-2 font-bold leading-snug">{movie.title}</h3>
        <p className="mt-1 flex gap-3 text-sm text-dim">
          <span>{formatYear(movie.release_date)}</span>
          <span className="text-bulb">★ {formatRating(movie.vote_average)}</span>
        </p>
      </Link>
    </article>
  );
}
```

Yang berubah: poster, judul, dan info dibungkus `<Link to={`/movie/${movie.id}`}>`. Klik di mana saja pada kartu membuka halaman detail film tersebut, misalnya `/movie/550`.

### 7.5 Buat empat halaman

Buat folder `src/pages/`. Isi `App.jsx` dari Step 6 dipindahkan ke `HomePage`, ditambah judul tab dan jumlah film.

**File: `src/pages/HomePage.jsx`**

```jsx
import MovieGrid from "../components/MovieGrid.jsx";
import StatusMessage from "../components/StatusMessage.jsx";
import useFetch from "../hooks/useFetch.js";
import { discoverMoviesUrl } from "../api/tmdb.js";

export default function HomePage() {
  const { data, loading, error, retry } = useFetch(discoverMoviesUrl());
  const movies = data?.results ?? [];
  const heading = "Film populer";

  return (
    <div className="space-y-8">
      <title>{`${heading} | Layar`}</title>

      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
        <h1 className="font-display text-4xl font-extrabold leading-none md:text-5xl">{heading}</h1>
        {data && !loading && (
          <p className="text-sm text-dim">{data.total_results.toLocaleString("id-ID")} film</p>
        )}
      </div>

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
      ) : (
        <MovieGrid movies={movies} />
      )}
    </div>
  );
}
```

| Bagian | Penjelasan |
|---|---|
| `<title>` di dalam component | Fitur React 19: tag `<title>` di mana pun otomatis dipindahkan ke `<head>`. Judul tab browser ikut berubah per halaman |
| `` {`${heading} \| Layar`} `` | Isi `<title>` harus satu teks utuh, jadi kita gabungkan dengan template string |
| `toLocaleString("id-ID")` | Format angka Indonesia: `1040000` menjadi `1.040.000` |

Halaman detail dan favorit untuk sementara hanya berisi tulisan sederhana. Isinya dibuat di Step 11 dan Step 12.

**File: `src/pages/MovieDetailPage.jsx`**

```jsx
import { Link, useParams } from "react-router-dom";

export default function MovieDetailPage() {
  const { id } = useParams();

  return (
    <div className="space-y-4">
      <title>Detail film | Layar</title>
      <h1 className="font-display text-5xl font-extrabold">Detail film {id}</h1>
      <p className="text-dim">Isi halaman ini kita buat di Step 11.</p>
      <Link to="/" className="font-bold text-bulb hover:text-paper">
        Kembali ke beranda
      </Link>
    </div>
  );
}
```

`useParams()` membaca bagian dinamis URL. Route-nya nanti `/movie/:id`, jadi untuk URL `/movie/550`, nilai `id` adalah `"550"` (selalu berupa teks).

**File: `src/pages/FavoritesPage.jsx`**

```jsx
export default function FavoritesPage() {
  return (
    <div className="space-y-4">
      <title>Favorit | Layar</title>
      <h1 className="font-display text-5xl font-extrabold">Favorit saya</h1>
      <p className="text-dim">Isi halaman ini kita buat di Step 12.</p>
    </div>
  );
}
```

**File: `src/pages/NotFoundPage.jsx`**

```jsx
import { Link } from "react-router-dom";
import StatusMessage from "../components/StatusMessage.jsx";

export default function NotFoundPage() {
  return (
    <>
      <title>Halaman tidak ada | Layar</title>
      <StatusMessage title="Halaman tidak ada" message="Alamat ini tidak ada di website Layar.">
        <Link to="/" className="rounded bg-bulb px-5 py-2 font-bold text-ink hover:bg-paper">
          Kembali ke beranda
        </Link>
      </StatusMessage>
    </>
  );
}
```

`<>...</>` adalah **Fragment**: pembungkus yang tidak menghasilkan elemen HTML apa pun. Dipakai karena component harus mengembalikan satu elemen induk.

### 7.6 Daftarkan route di App

`App.jsx` sekarang hanya berisi daftar route.

**File: `src/App.jsx`**

```jsx
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import HomePage from "./pages/HomePage.jsx";
import MovieDetailPage from "./pages/MovieDetailPage.jsx";
import FavoritesPage from "./pages/FavoritesPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/movie/:id" element={<MovieDetailPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
```

**Bedah kode:**

| Bagian | Penjelasan |
|---|---|
| `<Route element={<Layout />}>` tanpa `path` | Route pembungkus (layout route). Semua route di dalamnya ditampilkan di posisi `<Outlet />` milik `Layout` |
| `path="/movie/:id"` | Titik dua menandai bagian dinamis. `/movie/550` dan `/movie/12` sama-sama cocok |
| `path="*"` | Cocok dengan URL apa pun yang tidak cocok dengan route lain. Dipakai untuk halaman 404 |

**Cek:**

- [ ] Beranda menampilkan judul "Film populer", jumlah film di kanan, dan 20 poster.
- [ ] Judul tab browser "Film populer | Layar".
- [ ] Klik sebuah kartu. URL berubah menjadi `/movie/<angka>`, halaman menampilkan "Detail film <angka>", dan halaman **tidak** berkedip putih.
- [ ] Klik "Favorit" di navbar. Garis bawah kuning pindah ke menu Favorit.
- [ ] Tekan tombol Back browser. Kembali ke halaman sebelumnya.
- [ ] Ketik manual `http://localhost:5173/asal-aja`. Muncul "Halaman tidak ada".
- [ ] Scroll ke bawah beranda, klik kartu di baris terakhir. Halaman detail terbuka dari paling atas.

**Kalau Error:**

| Gejala | Penyebab | Solusi |
|---|---|---|
| `useRoutes() may be used only in the context of a <Router> component` | `BrowserRouter` belum dipasang | Cek `main.jsx` membungkus `<App />` dengan `<BrowserRouter>` |
| Halaman kosong di bawah navbar | `Layout` belum memakai `<Outlet />` | Pastikan `Layout.jsx` sama dengan Step 7.2 |
| Menu Beranda selalu bergaris bawah | Lupa `end` di `NavLink` Beranda | `<NavLink to="/" end ...>` |
| Klik kartu membuat halaman berkedip putih | Masih memakai `<a href>` | Pakai `<Link to>` dari `react-router-dom` |
| `Detail film undefined` | Nama param di route berbeda dengan yang dibaca | Route `/movie/:id` dibaca dengan `const { id } = useParams()`. Nama harus sama |
| Error `Cannot destructure property 'children'` atau isi halaman tidak muncul | `Layout` masih versi Step 3 | Ganti seluruh isi `Layout.jsx` dengan versi Step 7.2 |

---

## Step 8: Fitur search

**Tujuan:** kotak pencarian di beranda. User mengetik judul, hasil muncul setelah user berhenti mengetik, dan kata kunci tersimpan di URL (`/?q=batman`).

**Teori:** [8.2 Contoh kasus: debounce](reactjs-teori.md#82-contoh-kasus-debounce), [9.3 Menyimpan state di URL](reactjs-teori.md#93-menyimpan-state-di-url), [6.7 Lifting state up](reactjs-teori.md#67-lifting-state-up)

### 8.1 Hook useDebounce

**File: `src/hooks/useDebounce.js`**

```js
import { useEffect, useState } from "react";

// Mengembalikan value yang "ditunda".
// Nilai baru baru dipakai setelah value tidak berubah selama `delay` milidetik.
export default function useDebounce(value, delay = 500) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);

    // value berubah lagi sebelum waktunya habis? Batalkan timer lama.
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
```

Kuncinya di **cleanup**. Setiap `value` berubah (user mengetik huruf baru), React menjalankan cleanup dulu (`clearTimeout` membatalkan timer lama), lalu memasang timer baru. `setDebounced` hanya sempat jalan kalau user diam selama 500 ms.

### 8.2 Component SearchBar

**File: `src/components/SearchBar.jsx`**

```jsx
export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative">
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-dim"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </svg>

      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Cari judul film, misalnya Interstellar"
        aria-label="Cari judul film"
        className="w-full rounded border border-line bg-panel py-3 pl-11 pr-20 placeholder:text-dim focus:border-bulb focus:outline-none"
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded px-3 py-1 text-sm text-dim hover:text-paper"
        >
          Hapus
        </button>
      )}
    </div>
  );
}
```

**Bedah kode:**

| Bagian | Penjelasan |
|---|---|
| Props `value` dan `onChange` | `SearchBar` tidak punya state sendiri. Nilainya dikendalikan induk (`HomePage`). Pola ini disebut **lifting state up**: state ditaruh di component induk yang membutuhkannya |
| `onChange(event.target.value)` | Yang dikirim ke induk adalah teksnya, bukan objek event. Induk jadi tidak perlu tahu detail input |
| `<svg>` | Ikon kaca pembesar langsung ditulis sebagai SVG, jadi tidak perlu library ikon. Di JSX, atribut `stroke-width` ditulis `strokeWidth` |
| `aria-hidden="true"` | Ikon hanya hiasan, jadi disembunyikan dari pembaca layar |
| `pointer-events-none` | Klik pada ikon tembus ke input di bawahnya |
| `aria-label` | Input tanpa label teks butuh label untuk pembaca layar |
| `{value && <button>}` | Tombol "Hapus" hanya muncul kalau ada teks |

### 8.3 HomePage dengan search

**File: `src/pages/HomePage.jsx`**

```jsx
import { useSearchParams } from "react-router-dom";
import SearchBar from "../components/SearchBar.jsx";
import MovieGrid from "../components/MovieGrid.jsx";
import StatusMessage from "../components/StatusMessage.jsx";
import useFetch from "../hooks/useFetch.js";
import useDebounce from "../hooks/useDebounce.js";
import { discoverMoviesUrl, searchMoviesUrl } from "../api/tmdb.js";

export default function HomePage() {
  // [A] Kata kunci disimpan di URL, contoh /?q=batman
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q") ?? "";

  // [B] Kata kunci yang dikirim ke TMDB ditunda 500 ms (debounce)
  const debouncedQ = useDebounce(q, 500);
  const query = q.trim() === "" ? "" : debouncedQ.trim();

  // [C] Ada kata kunci: pakai endpoint search. Tidak ada: daftar film populer.
  const url = query ? searchMoviesUrl({ query }) : discoverMoviesUrl();
  const { data, loading, error, retry } = useFetch(url);
  const movies = data?.results ?? [];

  // [D] Tulis kata kunci ke URL
  function handleSearch(text) {
    const next = new URLSearchParams();
    if (text) next.set("q", text);
    setSearchParams(next, { replace: true });
  }

  const heading = query ? `Hasil pencarian "${query}"` : "Film populer";

  return (
    <div className="space-y-8">
      <title>{`${heading} | Layar`}</title>

      <SearchBar value={q} onChange={handleSearch} />

      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
        <h1 className="font-display text-4xl font-extrabold leading-none md:text-5xl">{heading}</h1>
        {data && !loading && (
          <p className="text-sm text-dim">{data.total_results.toLocaleString("id-ID")} film</p>
        )}
      </div>

      {/* [E] Pilih tampilan sesuai keadaan: error, loading, kosong, atau ada data */}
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
          message={`Tidak ada film yang cocok dengan "${query}". Coba judul lain.`}
        >
          <button
            type="button"
            onClick={() => handleSearch("")}
            className="rounded bg-bulb px-5 py-2 font-bold text-ink hover:bg-paper"
          >
            Hapus pencarian
          </button>
        </StatusMessage>
      ) : (
        <MovieGrid movies={movies} />
      )}
    </div>
  );
}
```

**Bedah kode:**

| Penanda | Penjelasan |
|---|---|
| `[A]` | `useSearchParams` mengembalikan pasangan seperti `useState`. `searchParams.get("q")` menghasilkan `null` kalau tidak ada, jadi diberi cadangan `?? ""` |
| `[B]` | `debouncedQ` mengikuti `q` dengan jeda 500 ms. `query` langsung kosong saat `q` dikosongkan, supaya tombol "Hapus" terasa instan tanpa menunggu 500 ms. `.trim()` membuang spasi di awal dan akhir, jadi kotak berisi spasi saja tidak dianggap pencarian |
| `[C]` | URL dipilih berdasarkan `query`. Karena `useFetch` bergantung pada `url`, URL berubah otomatis memicu fetch baru |
| `[D]` | `new URLSearchParams()` membuat query string kosong, lalu `q` diisi kalau ada teks. `replace: true` membuat setiap huruf menimpa riwayat browser, bukan menambah. Tanpa ini, tombol Back harus ditekan 6 kali untuk keluar dari kata "batman" |
| `[E]` | Satu keadaan baru dibanding Step 7: hasil kosong (`movies.length === 0`). Tampilkan pesan dan tombol untuk menghapus pencarian |

Alur saat user mengetik "batman":

```
ketik huruf  ->  SearchBar onChange  ->  handleSearch("b")  ->  URL: /?q=b
             ->  HomePage render ulang  ->  q = "b" (isi kotak berubah langsung)
             ->  debouncedQ masih nilai lama, belum ada request baru
... user berhenti mengetik 500 ms ...
             ->  debouncedQ = "batman"  ->  url berubah  ->  useFetch mengambil hasil search
```

**Cek:**

- [ ] Ketik `batman`. Setelah berhenti sekitar setengah detik, grid berganti dengan film Batman dan judul menjadi `Hasil pencarian "batman"`.
- [ ] Buka tab **Network**, filter **Fetch/XHR**. Mengetik `batman` dengan cepat hanya menghasilkan **satu** request `search/movie`.
- [ ] URL menjadi `/?q=batman`. Refresh halaman, kotak tetap berisi "batman" dan hasilnya sama.
- [ ] Klik "Hapus" di kotak pencarian. Kotak kosong, grid kembali ke film populer, URL kembali `/`.
- [ ] Ketik `zzzxxqq`. Muncul "Film tidak ditemukan" dengan tombol "Hapus pencarian".
- [ ] Judul tab berubah menjadi `Hasil pencarian "batman" | Layar`.

**Kalau Error:**

| Gejala | Penyebab | Solusi |
|---|---|---|
| Tidak bisa mengetik di kotak | `value` terpasang tapi `onChange` tidak mengubah URL | Cek `<SearchBar value={q} onChange={handleSearch} />` |
| Request terkirim setiap huruf | URL memakai `q`, bukan `query` | `searchMoviesUrl({ query })` harus memakai `query` hasil debounce |
| Hasil tidak pernah muncul | `useDebounce` tidak pernah mengubah nilai | Cek `setDebounced(value)` di dalam `setTimeout` |
| Tombol Back harus diklik berkali-kali | Lupa `replace: true` | `setSearchParams(next, { replace: true })` |
| `useSearchParams is not a function` atau `is not defined` | Lupa import | `import { useSearchParams } from "react-router-dom";` |
| `Cannot read properties of undefined (reading 'get')` | Destructuring pakai kurung kurawal | `const [searchParams, setSearchParams] = useSearchParams();` memakai kurung siku |

---

## Step 9: Filter kategori, tahun, dan urutan

**Tujuan:** tiga dropdown di bawah kotak search untuk menyaring film berdasarkan kategori dan tahun rilis, serta mengurutkannya (populer, rating tertinggi, terbaru, terlama). Ketiganya bisa digabung.

**Teori:** [6.5 Controlled input](reactjs-teori.md#65-controlled-input), [6.7 Lifting state up](reactjs-teori.md#67-lifting-state-up), [Bab 5: List dan key](reactjs-teori.md#bab-5-list-dan-key)

Kenapa dropdown? TMDB punya 19 kategori dan daftar tahunnya lebih dari 100. Kalau dijadikan tombol, layar HP penuh sebelum filmnya terlihat. Tag `<select>` bawaan browser juga sudah bisa dipakai dengan keyboard dan tampil sebagai pemilih bawaan di HP.

### 9.1 Filter yang disediakan TMDB

TMDB menyebut kategori sebagai **genre**. Setiap genre punya id angka:

```js
// GET /genre/movie/list
{
  genres: [
    { id: 28, name: "Action" },
    { id: 12, name: "Adventure" },
    { id: 27, name: "Horror" },
    // ...19 genre
  ]
}
```

Semua filter dikirim ke endpoint `/discover/movie`. Fungsi `discoverMoviesUrl` di `tmdb.js` (Step 6.1) sudah menyiapkannya:

| Pilihan user | URL website | Parameter yang dikirim ke TMDB |
|---|---|---|
| Kategori Horror | `?genre=27` | `with_genres=27` |
| Tahun 2020 | `?year=2020` | `primary_release_date.gte=2020-01-01` dan `primary_release_date.lte=2020-12-31` |
| Populer | (tanpa `sort`) | `sort_by=popularity.desc` |
| Rating tertinggi | `?sort=rating` | `sort_by=vote_average.desc` dan `vote_count.gte=200` |
| Terbaru | `?sort=latest` | `sort_by=primary_release_date.desc`, `vote_count.gte=10`, dan tanggal rilis maksimal hari ini |
| Terlama | `?sort=oldest` | `sort_by=primary_release_date.asc` |

`gte` artinya lebih besar atau sama dengan, `lte` artinya lebih kecil atau sama dengan. `desc` mengurutkan dari besar ke kecil, `asc` dari kecil ke besar.

Dua urutan butuh syarat tambahan:

- **Rating tertinggi** butuh minimal 200 suara. Tanpa syarat ini, film dengan satu suara bernilai 10 ada di urutan pertama.
- **Terbaru** dibatasi sampai hari ini, karena TMDB juga menyimpan film yang belum rilis. Syarat minimal 10 suara membuang film yang belum punya rating.

**Search dan filter tidak bisa digabung**, karena endpoint `/search/movie` tidak menerima kategori dan urutan. Di project ini keduanya saling menggantikan:

| Aksi user | Yang terjadi | URL |
|---|---|---|
| Pilih Horror, lalu tahun 2020 | Kedua filter digabung | `/?genre=27&year=2020` |
| Mengetik di kotak search | Semua filter dilepas | `/?q=batman` |
| Memilih filter saat ada kata kunci | Kata kunci dihapus | `/?genre=27` |
| Klik "Reset filter" | Kembali ke film populer | `/` |

### 9.2 Pilihan dropdown: filters.js

Daftar kategori datang dari TMDB. Pilihan tahun dan urutan kita buat sendiri di file ini.

**File: `src/utils/filters.js`**

```js
// Pilihan dropdown "Urutkan".
// value = nilai di URL, label = teks di dropdown, heading = judul halaman
export const SORT_OPTIONS = [
  { value: "", label: "Populer", heading: "Film populer" },
  { value: "rating", label: "Rating tertinggi", heading: "Film rating tertinggi" },
  { value: "latest", label: "Terbaru", heading: "Film terbaru" },
  { value: "oldest", label: "Terlama", heading: "Film terlama" },
];

const FIRST_YEAR = 1900;

// Daftar tahun dari tahun ini mundur sampai 1900: [2026, 2025, ..., 1900]
export function yearOptions() {
  const years = [];
  for (let year = new Date().getFullYear(); year >= FIRST_YEAR; year--) {
    years.push(year);
  }
  return years;
}
```

**Bedah kode:**

| Bagian | Penjelasan |
|---|---|
| `SORT_OPTIONS` | Satu daftar dipakai di dua tempat: `label` untuk dropdown, `heading` untuk judul halaman |
| `value: ""` pada Populer | Populer adalah urutan bawaan, jadi URL-nya tidak perlu diisi `sort` |
| `yearOptions()` | Tahun pertama dihitung dari tanggal hari ini, jadi daftarnya tidak perlu diubah setiap ganti tahun |

### 9.3 Component FilterBar

**File: `src/components/FilterBar.jsx`**

```jsx
import { SORT_OPTIONS, yearOptions } from "../utils/filters.js";

// Satu dropdown lengkap dengan labelnya. children = daftar <option>
function SelectField({ label, value, onChange, children }) {
  return (
    <label className="flex flex-col gap-1 text-sm text-dim">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded border border-line bg-panel px-3 py-2 text-base text-paper scheme-dark hover:border-paper"
      >
        {children}
      </select>
    </label>
  );
}

// genres = daftar kategori dari TMDB, contoh [{ id: 28, name: "Action" }, ...]
// genre, year, sort = pilihan aktif dalam bentuk teks ("" = pilihan pertama)
export default function FilterBar({ genres, genre, year, sort, onChange, onReset }) {
  const hasFilter = genre !== "" || year !== "" || sort !== "";

  return (
    <div
      role="group"
      aria-label="Filter film"
      className="grid grid-cols-2 items-end gap-3 md:grid-cols-4"
    >
      <SelectField label="Kategori" value={genre} onChange={(value) => onChange("genre", value)}>
        <option value="">Semua kategori</option>
        {genres.map((item) => (
          <option key={item.id} value={item.id}>
            {item.name}
          </option>
        ))}
      </SelectField>

      <SelectField label="Tahun rilis" value={year} onChange={(value) => onChange("year", value)}>
        <option value="">Semua tahun</option>
        {yearOptions().map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </SelectField>

      <SelectField label="Urutkan" value={sort} onChange={(value) => onChange("sort", value)}>
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </SelectField>

      <button
        type="button"
        onClick={onReset}
        disabled={!hasFilter}
        className="rounded border border-bulb bg-bulb px-3 py-2 font-bold text-ink hover:border-paper hover:bg-paper disabled:cursor-not-allowed disabled:border-line disabled:bg-transparent disabled:text-dim"
      >
        Reset filter
      </button>
    </div>
  );
}
```

**Bedah kode:**

| Bagian | Penjelasan |
|---|---|
| `SelectField` | Component kecil yang hanya dipakai di file ini. Tiga dropdown punya bentuk sama, jadi class dan labelnya cukup ditulis sekali |
| `<label>` membungkus `<select>` | Klik tulisan "Kategori" ikut memilih dropdown-nya, dan pembaca layar tahu nama dropdown itu |
| `value` dan `onChange` di `<select>` | Controlled input, sama seperti kotak search. Pilihan yang tampil selalu mengikuti URL |
| `onChange("genre", value)` | Ketiga dropdown memakai satu fungsi dari induk. Teks pertama memberi tahu filter mana yang berubah |
| `<option value="">` | Pilihan "semua". Nilai kosong berarti filter tidak dipakai |
| `scheme-dark` | Meminta browser memakai warna gelap untuk daftar pilihan dan panah dropdown |
| `grid-cols-2 md:grid-cols-4` | Di HP tersusun 2 kolom, di layar lebar sejajar satu baris |
| `disabled={!hasFilter}` | Tombol reset mati kalau tidak ada filter yang aktif |
| `bg-bulb` dan `disabled:bg-transparent` | Tombol reset berwarna kuning saat ada filter yang bisa dihapus. Saat mati, class `disabled:` mengganti warnanya menjadi garis tepi dengan teks redup |

### 9.4 HomePage dengan filter

**File: `src/pages/HomePage.jsx`**

```jsx
import { useSearchParams } from "react-router-dom";
import SearchBar from "../components/SearchBar.jsx";
import FilterBar from "../components/FilterBar.jsx";
import MovieGrid from "../components/MovieGrid.jsx";
import StatusMessage from "../components/StatusMessage.jsx";
import useFetch from "../hooks/useFetch.js";
import useDebounce from "../hooks/useDebounce.js";
import { discoverMoviesUrl, genresUrl, searchMoviesUrl } from "../api/tmdb.js";
import { SORT_OPTIONS } from "../utils/filters.js";

export default function HomePage() {
  // [A] Baca keadaan halaman dari URL, contoh /?genre=28&year=2020
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const genre = searchParams.get("genre") ?? "";
  const year = searchParams.get("year") ?? "";
  const sort = searchParams.get("sort") ?? "";

  // [B] Kata kunci yang dikirim ke TMDB ditunda 500 ms (debounce)
  const debouncedQ = useDebounce(q, 500);
  const query = q.trim() === "" ? "" : debouncedQ.trim();

  // [C] Daftar kategori untuk dropdown
  const { data: genreData } = useFetch(genresUrl());
  const genres = genreData?.genres ?? [];

  // [D] Ada kata kunci: pakai endpoint search. Tidak ada: pakai discover dengan filter.
  const url = query
    ? searchMoviesUrl({ query })
    : discoverMoviesUrl({ genre, year, sort });
  const { data, loading, error, retry } = useFetch(url);
  const movies = data?.results ?? [];

  // [E] Tiga cara mengubah URL
  function handleSearch(text) {
    const next = new URLSearchParams(); // mulai kosong: filter ikut terhapus
    if (text) next.set("q", text);
    setSearchParams(next, { replace: true });
  }

  function handleFilter(name, value) {
    const next = new URLSearchParams(searchParams); // salin filter lain yang sudah dipilih
    next.delete("q");
    if (value) next.set(name, value);
    else next.delete(name);
    setSearchParams(next);
  }

  function handleReset() {
    setSearchParams({});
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
        <MovieGrid movies={movies} />
      )}
    </div>
  );
}
```

**Bedah kode (bagian baru):**

| Penanda | Penjelasan |
|---|---|
| `[A]` | Selain `q`, sekarang juga membaca `genre`, `year`, dan `sort` dari URL |
| `[C]` | `useFetch` dipakai dua kali di satu component: untuk genre dan untuk film. Setiap pemakaian punya state sendiri. `data: genreData` mengganti nama variabel supaya tidak bentrok dengan `data` film |
| `[D]` | Ketiga filter dikirim ke `discoverMoviesUrl`. Filter yang kosong tidak ikut masuk ke URL API |
| `[E] handleFilter` | `new URLSearchParams(searchParams)` menyalin filter lain, jadi memilih tahun tidak menghapus kategori. `q` dihapus karena search dan filter tidak bisa digabung |
| `[E] handleSearch` | Mulai dari kosong, jadi semua filter terlepas |
| `[E] handleReset` | `setSearchParams({})` mengosongkan semua parameter URL |
| `[F]` | Judul dirangkai dari urutan, kategori, dan tahun, misalnya "Film rating tertinggi kategori Horror tahun 2020". Nama kategori baru muncul setelah daftar genre selesai dimuat |
| `[G]` | Gabungan filter bisa tidak punya hasil. Pesan dan teks tombolnya dibedakan antara search dan filter |

**Cek:**

- [ ] Di bawah kotak search ada tiga dropdown (Kategori, Tahun rilis, Urutkan) dan tombol "Reset filter" yang masih redup.
- [ ] Pilih kategori Horror. URL menjadi `/?genre=27`, judul menjadi "Film populer kategori Horror", dan tombol "Reset filter" berubah kuning.
- [ ] Tambah tahun 2020. URL menjadi `/?genre=27&year=2020`, dan semua film di grid rilis tahun 2020.
- [ ] Ubah urutan ke "Rating tertinggi". Rating film di grid urut dari besar ke kecil.
- [ ] Refresh halaman. Ketiga dropdown tetap di pilihan yang sama.
- [ ] Klik "Reset filter". Semua dropdown kembali ke pilihan pertama dan URL kembali `/`.
- [ ] Pilih "Terbaru". Tidak ada film dengan tanggal rilis setelah hari ini.
- [ ] Pilih "Terlama". Muncul film dari tahun 1800-an.
- [ ] Gabungkan Horror, tahun 1950, dan "Rating tertinggi". Muncul "Film tidak ditemukan" dengan tombol "Reset filter".
- [ ] Ketik `toy` di kotak search. Semua dropdown kembali ke pilihan pertama.
- [ ] Pilih kategori saat ada kata kunci. Kotak search menjadi kosong.
- [ ] Tombol Back browser kembali ke filter sebelumnya.

**Kalau Error:**

| Gejala | Penyebab | Solusi |
|---|---|---|
| Dropdown kategori hanya berisi "Semua kategori" | Fetch genre gagal atau nama field salah | Cek request `genre/movie/list` di tab Network. Datanya di `genreData.genres` |
| Memilih dropdown tidak mengubah pilihan | `onChange` tidak mengubah URL | Cek `onChange={handleFilter}` di `HomePage` |
| Memilih tahun menghapus kategori | `handleFilter` memakai `new URLSearchParams()` kosong | Harus `new URLSearchParams(searchParams)` |
| Pilihan berubah tapi grid tetap | Filter tidak dikirim ke fungsi URL | `discoverMoviesUrl({ genre, year, sort })` |
| Semua urutan hasilnya sama | `tmdb.js` belum punya `SORT_PARAMS` | Samakan `tmdb.js` dengan Step 6.1 |
| `Each child in a list should have a unique "key" prop` | Lupa `key` di `<option>` | `key={item.id}` |

---

## Step 10: Pagination

**Tujuan:** tombol untuk pindah halaman daftar film (Sebelumnya, nomor halaman, Berikutnya). Nomor halaman tersimpan di URL (`?page=2`).

### 10.1 Pagination di TMDB

TMDB tidak mengirim semua film sekaligus. Setiap request hanya berisi 20 film, dan kita memilih halaman dengan parameter `page`:

```
/discover/movie?page=1   ->  film ke-1 sampai 20
/discover/movie?page=2   ->  film ke-21 sampai 40
```

Respons TMDB memberi tahu jumlah halaman lewat `total_pages`. Tapi TMDB hanya melayani **sampai halaman 500**. Meminta `page=501` menghasilkan error. Karena itu jumlah halaman yang kita tampilkan adalah yang lebih kecil antara `total_pages` dan 500:

```js
const totalPages = Math.min(data?.total_pages ?? 1, MAX_PAGES);
```

Aturan pagination di project ini:

| Aksi | Halaman |
|---|---|
| Klik nomor halaman | Pindah ke halaman itu, kata kunci atau filter tetap |
| Ganti filter atau kata kunci | Kembali ke halaman 1 |
| Refresh atau buka link `/?genre=27&page=3` | Langsung halaman 3 kategori Horror |

Alasan aturan kedua: bayangkan kamu di halaman 40 film populer, lalu memilih kategori yang hanya punya 5 halaman. Kalau halaman tidak di-reset, kamu meminta halaman 40 yang tidak ada.

### 10.2 Component Pagination

**File: `src/components/Pagination.jsx`**

```jsx
// Nomor halaman yang ditampilkan: 2 sebelum dan 2 sesudah halaman aktif.
// Contoh page = 7, totalPages = 500 -> [5, 6, 7, 8, 9]
function visiblePages(page, totalPages) {
  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, page + 2);
  const pages = [];
  for (let number = start; number <= end; number++) {
    pages.push(number);
  }
  return pages;
}

const baseClass = "min-w-10 rounded border px-3 py-2 text-sm font-bold";

// label = nama navigasi untuk pembaca layar, karena component ini dipasang dua kali
export default function Pagination({ page, totalPages, onPageChange, label }) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label={label} className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className={`${baseClass} border-line hover:border-paper disabled:cursor-not-allowed disabled:opacity-40`}
        >
          Sebelumnya
        </button>

        {visiblePages(page, totalPages).map((number) => (
          <button
            key={number}
            type="button"
            onClick={() => onPageChange(number)}
            aria-current={number === page ? "page" : undefined}
            className={
              number === page
                ? `${baseClass} border-bulb bg-bulb text-ink`
                : `${baseClass} border-line hover:border-paper`
            }
          >
            {number}
          </button>
        ))}

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          className={`${baseClass} border-line hover:border-paper disabled:cursor-not-allowed disabled:opacity-40`}
        >
          Berikutnya
        </button>
      </div>

      <p className="text-sm text-dim">
        Halaman {page} dari {totalPages}
      </p>
    </nav>
  );
}
```

**Bedah kode:**

| Bagian | Penjelasan |
|---|---|
| `visiblePages` | Fungsi JavaScript biasa, tanpa React. Menghasilkan array nomor di sekitar halaman aktif. `Math.max(1, ...)` mencegah nomor di bawah 1, `Math.min(totalPages, ...)` mencegah nomor melebihi halaman terakhir |
| `if (totalPages <= 1) return null` | Mengembalikan `null` artinya component tidak menampilkan apa pun. Hasil search yang hanya satu halaman tidak butuh pagination |
| `disabled={page === 1}` | Tombol Sebelumnya mati di halaman pertama. Class `disabled:opacity-40` membuat tombolnya pudar |
| `aria-current="page"` | Menandai nomor halaman yang aktif untuk pembaca layar |
| `aria-label={label}` | Component ini dipasang dua kali di beranda. `label` membedakan navigasi atas dan bawah untuk pembaca layar |
| `onPageChange(number)` | Component ini tidak mengubah URL sendiri. Ia hanya memberi tahu induk nomor yang dipilih |

### 10.3 HomePage versi akhir

**File: `src/pages/HomePage.jsx`**

```jsx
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
```

**Bedah kode (bagian baru):**

| Penanda | Penjelasan |
|---|---|
| `[A]` | `Number(searchParams.get("page"))` mengubah teks `"2"` menjadi angka `2`. Kalau tidak ada atau bukan angka hasilnya `0` atau `NaN`, jadi `\|\| 1` memberi cadangan halaman 1. `Math.max(1, ...)` mencegah halaman negatif seperti `?page=-3` |
| `[D]` | `page` ikut dikirim ke kedua fungsi URL. Berpindah halaman mengubah URL API, jadi `useFetch` otomatis mengambil data baru |
| `totalPages` | Dibatasi maksimal 500 sesuai batas TMDB |
| `[E] handlePageChange` | Di sini `new URLSearchParams(searchParams)` **menyalin** parameter yang ada, lalu hanya mengubah `page`. Jadi kata kunci atau filter tetap. `window.scrollTo` membawa user ke atas untuk melihat film halaman baru |
| `[E] handleSearch` dan `handleFilter` | `handleSearch` mulai dari kosong, dan `handleFilter` sekarang menghapus `page`. Karena itu ganti kata kunci atau filter selalu kembali ke halaman 1 |
| `<Pagination />` dua kali | Component yang sama dipasang di atas dan di bawah grid. Keduanya menerima `page` dan `handlePageChange` yang sama, jadi nomor aktifnya selalu sama. User bisa pindah halaman tanpa scroll ke bawah dulu |
| `<> ... </>` | Fragment untuk mengembalikan tiga elemen (pagination atas, grid, pagination bawah) di satu cabang ternary |

**Cek:**

- [ ] Di atas **dan** di bawah grid muncul tombol "Sebelumnya" (pudar), nomor 1 sampai 3, "Berikutnya", dan teks "Halaman 1 dari 500".
- [ ] Klik "Berikutnya". URL menjadi `/?page=2`, film berganti, layar kembali ke atas.
- [ ] Klik "Berikutnya" di pagination atas, lalu di pagination bawah. Keduanya bekerja dan nomor kuningnya selalu sama.
- [ ] Klik nomor 4. Nomor yang tampil menjadi 2, 3, 4, 5, 6 dengan 4 berwarna kuning.
- [ ] Pilih kategori Horror, pindah ke halaman 3. URL menjadi `/?genre=27&page=3`. Refresh, tetap halaman 3 Horror.
- [ ] Dari halaman 3 Horror, pilih kategori Comedy. URL menjadi `/?genre=35`, kembali ke halaman 1.
- [ ] Cari `batman`, lalu pindah ke halaman 2. URL berisi `q=batman&page=2`.
- [ ] Buka `/?page=500`. Tombol "Berikutnya" pudar dan tidak bisa diklik.
- [ ] Tombol Back browser kembali ke halaman sebelumnya.

**Kalau Error:**

| Gejala | Penyebab | Solusi |
|---|---|---|
| Klik halaman 2 tapi film tidak berubah | `page` tidak dikirim ke fungsi URL | `discoverMoviesUrl({ genre, year, sort, page })` dan `searchMoviesUrl({ query, page })` |
| Pindah halaman membuat filter hilang | `handlePageChange` memakai `new URLSearchParams()` kosong | Harus `new URLSearchParams(searchParams)` |
| Ganti filter tetap di halaman 40 | `handleFilter` tidak menghapus `page` | Tambahkan `next.delete("page")` |
| Teks "Halaman 1 dari 50000" dan klik halaman tinggi error | Lupa membatasi `MAX_PAGES` | `Math.min(data?.total_pages ?? 1, MAX_PAGES)` dan import `MAX_PAGES` |
| Halaman `page` terbaca `"2"` dan nomor 2 tidak kuning | `page` masih teks | Ubah dengan `Number(...)`. Perbandingan `"2" === 2` bernilai `false` |
| Pagination tidak muncul sama sekali | `totalPages` bernilai 1 | Cek `data.total_pages` di Console. Hasil search yang sedikit memang hanya satu halaman |

---

## Step 11: Halaman detail film

**Tujuan:** halaman `/movie/:id` menampilkan gambar latar, poster, judul, rating, tahun, durasi, genre, sinopsis, link trailer, dan daftar pemeran.

**Teori:** [9.2 Komponen dan hook router](reactjs-teori.md#92-komponen-dan-hook-router), [3.3 Conditional rendering](reactjs-teori.md#33-conditional-rendering)

### 11.1 Data detail dari TMDB

Halaman detail mengambil id film dari URL dengan `useParams`, lalu memanggil endpoint detail:

```
URL browser:  /movie/550
useParams():  { id: "550" }
URL API:      /movie/550?append_to_response=credits,videos
```

`append_to_response=credits,videos` meminta data pemeran (`credits`) dan video (`videos`) di dalam respons yang sama. Tanpa itu kita butuh tiga request terpisah. Bentuk datanya kira-kira:

```js
{
  id: 550,
  title: "Fight Club",
  tagline: "...",
  overview: "...",
  runtime: 139,               // durasi dalam menit
  release_date: "1999-10-15",
  vote_average: 8.4,
  poster_path: "/....jpg",
  backdrop_path: "/....jpg",  // gambar latar lebar
  genres: [{ id: 18, name: "Drama" }],
  credits: { cast: [{ credit_id, name, character, profile_path }, ...] },
  videos: { results: [{ site: "YouTube", type: "Trailer", key: "..." }, ...] }
}
```

Perhatikan bedanya dengan data di daftar film: di daftar, genre berupa `genre_ids: [18]`, sedangkan di detail berupa `genres: [{ id, name }]`.

Halaman detail juga perlu tombol "Kembali". `navigate(-1)` sama seperti tombol Back browser. Masalahnya, kalau user membuka link detail langsung dari tab baru, tidak ada halaman sebelumnya di aplikasi ini. Untuk kasus itu kita arahkan ke beranda.

### 11.2 MovieDetailPage

**File: `src/pages/MovieDetailPage.jsx`**

```jsx
import { useNavigate, useParams } from "react-router-dom";
import StatusMessage from "../components/StatusMessage.jsx";
import useFetch from "../hooks/useFetch.js";
import { imageUrl, movieDetailUrl } from "../api/tmdb.js";
import { formatRating, formatRuntime, formatYear } from "../utils/format.js";

export default function MovieDetailPage() {
  // [A] Ambil :id dari URL /movie/:id
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: movie, loading, error, retry } = useFetch(movieDetailUrl(id));

  // [B] Kembali ke halaman sebelumnya. Kalau halaman ini dibuka langsung, ke beranda.
  function goBack() {
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate("/");
  }

  const backButton = (
    <button type="button" onClick={goBack} className="mb-6 text-sm font-bold text-dim hover:text-paper">
      ← Kembali
    </button>
  );

  if (error) {
    return (
      <div>
        {backButton}
        <StatusMessage title="Gagal memuat film" message={error}>
          <button
            type="button"
            onClick={retry}
            className="rounded bg-bulb px-5 py-2 font-bold text-ink hover:bg-paper"
          >
            Coba lagi
          </button>
        </StatusMessage>
      </div>
    );
  }

  // [C] Selama loading, atau data lama dari film sebelumnya masih tersimpan
  if (loading || !movie || String(movie.id) !== id) {
    return (
      <div>
        {backButton}
        <div className="flex animate-pulse flex-col gap-8 md:flex-row" aria-busy="true">
          <div className="aspect-[2/3] w-full max-w-64 rounded bg-panel" />
          <div className="flex-1 space-y-4">
            <div className="h-12 w-2/3 rounded bg-panel" />
            <div className="h-4 w-1/3 rounded bg-panel" />
            <div className="h-28 rounded bg-panel" />
          </div>
        </div>
      </div>
    );
  }

  // [D] Siapkan data turunan
  const poster = imageUrl(movie.poster_path);
  const backdrop = imageUrl(movie.backdrop_path, "w1280");
  const cast = movie.credits?.cast.slice(0, 10) ?? [];
  const trailer = movie.videos?.results.find(
    (video) => video.site === "YouTube" && video.type === "Trailer",
  );

  return (
    <div>
      <title>{`${movie.title} | Layar`}</title>
      {backButton}

      {backdrop && (
        <img
          src={backdrop}
          alt=""
          className="mb-8 aspect-[21/9] w-full rounded object-cover opacity-70"
        />
      )}

      <div className="flex flex-col gap-8 md:flex-row">
        {poster ? (
          <img
            src={poster}
            alt={`Poster ${movie.title}`}
            className="w-full max-w-64 self-start rounded ring-1 ring-line"
          />
        ) : (
          <div className="flex aspect-[2/3] w-full max-w-64 items-center justify-center rounded bg-panel text-dim">
            Poster belum ada
          </div>
        )}

        <div className="flex-1 space-y-5">
          <div>
            <h1 className="font-display text-5xl font-extrabold leading-none md:text-6xl">
              {movie.title}
            </h1>
            {movie.tagline && <p className="mt-2 italic text-dim">{movie.tagline}</p>}
          </div>

          <dl className="flex flex-wrap gap-x-8 gap-y-2">
            <div>
              <dt className="text-sm text-dim">Rating</dt>
              <dd className="font-bold text-bulb">★ {formatRating(movie.vote_average)}</dd>
            </div>
            <div>
              <dt className="text-sm text-dim">Tahun</dt>
              <dd className="font-bold">{formatYear(movie.release_date)}</dd>
            </div>
            <div>
              <dt className="text-sm text-dim">Durasi</dt>
              <dd className="font-bold">{formatRuntime(movie.runtime)}</dd>
            </div>
          </dl>

          <ul className="flex flex-wrap gap-2">
            {movie.genres.map((genre) => (
              <li key={genre.id} className="rounded border border-line px-3 py-1 text-sm">
                {genre.name}
              </li>
            ))}
          </ul>

          <p className="max-w-2xl leading-relaxed">
            {movie.overview || "Sinopsis film ini belum tersedia di TMDB."}
          </p>

          <div className="flex flex-wrap gap-3">
            {trailer && (
              <a
                href={`https://www.youtube.com/watch?v=${trailer.key}`}
                target="_blank"
                rel="noreferrer"
                className="rounded bg-bulb px-4 py-2 font-bold text-ink hover:bg-paper"
              >
                Tonton trailer di YouTube
              </a>
            )}
          </div>
        </div>
      </div>

      {cast.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 font-display text-3xl font-bold">Pemeran</h2>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {cast.map((person) => {
              const photo = imageUrl(person.profile_path, "w185");
              return (
                <li key={person.credit_id} className="flex items-center gap-3">
                  {photo ? (
                    <img
                      src={photo}
                      alt={person.name}
                      loading="lazy"
                      className="h-14 w-14 shrink-0 rounded object-cover"
                    />
                  ) : (
                    <div className="h-14 w-14 shrink-0 rounded bg-panel" />
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold">{person.name}</p>
                    <p className="truncate text-sm text-dim">{person.character}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
```

**Bedah kode:**

| Penanda | Penjelasan |
|---|---|
| `[A]` | `useParams()` membaca `id` dari URL. `data: movie` mengganti nama `data` menjadi `movie` supaya kodenya lebih mudah dibaca |
| `[B]` | React Router menyimpan posisi riwayat di `window.history.state.idx`. Kalau lebih dari 0, ada halaman sebelumnya di aplikasi ini, jadi aman memakai `navigate(-1)` |
| `backButton` | JSX boleh disimpan di variabel lalu dipakai di beberapa `return` |
| **Early return** | `if (error) return ...` dan `if (loading ...) return ...` menangani keadaan khusus di awal. Kode di bawahnya bisa langsung memakai `movie` tanpa khawatir `null` |
| `[C]` | `String(movie.id) !== id` menjaga satu kasus: data film lama masih tersimpan sesaat saat URL sudah berganti ke film lain. Tanpa cek ini, judul film lama sempat terlihat sekejap |
| `[D]` | `slice(0, 10)` mengambil 10 pemeran pertama. `find` mencari video pertama yang berupa trailer di YouTube |
| `alt=""` di gambar latar | Gambar hiasan diberi `alt` kosong supaya dilewati pembaca layar. Poster punya `alt` deskriptif karena berisi informasi |
| `<dl>`, `<dt>`, `<dd>` | Tag HTML untuk pasangan label dan nilai, cocok untuk Rating, Tahun, Durasi |
| `target="_blank"` + `rel="noreferrer"` | Membuka YouTube di tab baru dengan aman |
| `movie.overview \|\| "..."` | Kalau sinopsis kosong (`""`), tampilkan teks pengganti |
| `<div className="flex flex-wrap gap-3">` | Tempat tombol. Sekarang hanya berisi link trailer. Di Step 12 tombol favorit ditambahkan di sini |

**Cek:**

- [ ] Klik sebuah kartu di beranda. Muncul kerangka abu-abu sebentar, lalu detail lengkap: gambar latar, poster, judul besar, rating, tahun, durasi, genre, sinopsis.
- [ ] Bagian "Pemeran" berisi 10 orang dengan foto, nama, dan peran.
- [ ] Kalau film punya trailer, ada tombol kuning "Tonton trailer di YouTube" yang membuka tab baru.
- [ ] Judul tab browser sama dengan judul film.
- [ ] Klik "← Kembali". Kembali ke beranda dengan filter, kata kunci, dan halaman yang sama seperti sebelumnya.
- [ ] Buka `http://localhost:5173/movie/550` langsung di tab baru, lalu klik "← Kembali". Pindah ke beranda.
- [ ] Buka `http://localhost:5173/movie/99999999`. Muncul "Gagal memuat film" dengan pesan "Data tidak ditemukan di TMDB."

**Kalau Error:**

| Gejala | Penyebab | Solusi |
|---|---|---|
| `Cannot read properties of null (reading 'title')` | Memakai `movie.title` sebelum data ada | Pastikan blok `if (loading \|\| !movie ...)` ada sebelum `return` utama |
| Kerangka abu-abu tidak pernah hilang | Membandingkan `movie.id` (angka) dengan `id` (teks) tanpa `String` | `String(movie.id) !== id` |
| `Cannot read properties of undefined (reading 'cast')` | Lupa `append_to_response` | Cek `movieDetailUrl` di `tmdb.js` |
| `movie.genres.map is not a function` | Memakai data dari daftar (`genre_ids`) bukan dari detail | Halaman detail harus memakai data dari `movieDetailUrl(id)` |
| Tombol Kembali membuka halaman di luar aplikasi | Memakai `navigate(-1)` tanpa pengecekan | Pakai fungsi `goBack` seperti di atas |
| Link trailer tidak muncul | Film memang tidak punya trailer YouTube | Normal. Coba film populer lain |

---

## Step 12: Fitur favorite

**Tujuan:** tombol hati di setiap kartu dan di halaman detail. Film yang ditandai muncul di halaman Favorit, jumlahnya tampil di navbar, dan tetap tersimpan walau browser ditutup.

**Teori:** [Bab 10: Context dan localStorage](reactjs-teori.md#bab-10-context-dan-localstorage)

### 12.1 Hook useLocalStorage

**File: `src/hooks/useLocalStorage.js`**

```js
import { useState } from "react";

// Seperti useState, tapi nilainya juga disimpan di localStorage
// supaya tidak hilang saat halaman di-refresh.
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue; // isi localStorage rusak atau diblokir browser
    }
  });

  function setStoredValue(newValue) {
    setValue(newValue);
    try {
      localStorage.setItem(key, JSON.stringify(newValue));
    } catch {
      // penyimpanan penuh atau diblokir: app tetap jalan tanpa menyimpan
    }
  }

  return [value, setStoredValue];
}
```

**Bedah kode:**

| Bagian | Penjelasan |
|---|---|
| `useState(() => { ... })` | **Lazy initial state**: nilai awal berupa fungsi, dan fungsi itu hanya dijalankan sekali saat render pertama. Membaca localStorage tidak perlu diulang setiap render |
| `saved ? JSON.parse(saved) : initialValue` | Kalau belum pernah disimpan, `getItem` menghasilkan `null`, jadi pakai nilai awal |
| `try/catch` | Isi localStorage bisa rusak atau diblokir (misalnya mode privat di beberapa browser). Aplikasi tetap jalan |
| `setStoredValue` | Mengubah state (supaya tampilan berubah) sekaligus menyimpan ke localStorage (supaya tidak hilang) |
| `return [value, setStoredValue]` | Mengembalikan pasangan seperti `useState`, jadi cara pakainya sama |

### 12.2 Context favorit

Context dipecah menjadi dua file. Alasannya: Vite memakai fitur Fast Refresh untuk memperbarui tampilan tanpa reload, dan fitur itu bekerja paling baik kalau satu file `.jsx` hanya meng-export component. Lint di project ini juga akan memberi peringatan kalau component dan hook dicampur dalam satu file.

**File: `src/context/FavoritesContext.js`**

```js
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
```

| Bagian | Penjelasan |
|---|---|
| `createContext(null)` | Membuat wadah. `null` adalah nilai kalau component tidak berada di dalam Provider |
| `useFavorites()` | Custom hook supaya component cukup menulis `useFavorites()`, tidak perlu import `useContext` dan `FavoritesContext` setiap kali |
| `throw new Error(...)` | Kalau lupa memasang Provider, kamu mendapat pesan yang jelas, bukan error membingungkan seperti `Cannot destructure property 'favorites' of null` |

**File: `src/context/FavoritesProvider.jsx`**

```jsx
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
```

**Bedah kode:**

| Bagian | Penjelasan |
|---|---|
| `useLocalStorage("favorites", [])` | Disimpan dengan nama `"favorites"`, nilai awal array kosong |
| `favorites.some(...)` | `true` kalau ada film dengan id tersebut |
| `favorites.filter(...)` | Menghapus dengan membuat array **baru** tanpa film itu |
| `[...favorites, {...}]` | Menambah dengan membuat array **baru**. Jangan memakai `favorites.push()` karena mengubah array lama dan React tidak mendeteksi perubahannya |
| Destructuring 5 field | Objek film dari TMDB punya banyak field. Kita simpan yang dibutuhkan `MovieCard` saja supaya localStorage tidak penuh |
| `value={{ ... }}` | Kurung kurawal pertama untuk JSX, kedua untuk objek. Objek ini yang dibaca lewat `useFavorites()` |
| `{children}` | Seluruh aplikasi yang dibungkus Provider |

### 12.3 Pasang Provider di main.jsx

**File: `src/main.jsx`**

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import FavoritesProvider from "./context/FavoritesProvider.jsx";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <FavoritesProvider>
        <App />
      </FavoritesProvider>
    </BrowserRouter>
  </StrictMode>,
);
```

`FavoritesProvider` membungkus `App`, jadi semua halaman dan component di dalamnya bisa memakai `useFavorites()`.

### 12.4 Tombol FavoriteButton

**File: `src/components/FavoriteButton.jsx`**

```jsx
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
```

**Bedah kode:**

| Bagian | Penjelasan |
|---|---|
| `useFavorites()` | Membaca context langsung. Tidak ada props favorit yang dioper dari induk |
| `withText` | Satu component, dua bentuk: ikon kecil di kartu, tombol berteks di halaman detail |
| `className = ""` | Induk bisa menambah class, misalnya posisi `absolute` di kartu |
| `aria-label` | Tombol yang hanya berisi ikon butuh label untuk pembaca layar. Tombol berteks tidak butuh, karena teksnya sudah menjadi label |
| `aria-pressed={active}` | Menandai tombol sebagai tombol nyala-mati (toggle) |
| `fill={active ? "currentColor" : "none"}` | Hati terisi warna saat aktif, hanya garis tepi saat tidak aktif. `currentColor` mengikuti warna teks (`text-bulb`) |
| `bg-ink/85` | Warna `ink` dengan opasitas 85%, supaya ikon tetap terbaca di atas poster yang terang |

### 12.5 Pasang tombol di kartu dan detail

**File: `src/components/MovieCard.jsx`**

```jsx
import { Link } from "react-router-dom";
import FavoriteButton from "./FavoriteButton.jsx";
import { imageUrl } from "../api/tmdb.js";
import { formatRating, formatYear } from "../utils/format.js";

export default function MovieCard({ movie }) {
  const poster = imageUrl(movie.poster_path, "w342");

  return (
    <article className="group relative">
      <Link to={`/movie/${movie.id}`} className="block rounded">
        <div className="aspect-[2/3] overflow-hidden rounded bg-panel ring-1 ring-line group-hover:ring-2 group-hover:ring-bulb">
          {poster ? (
            <img
              src={poster}
              alt={`Poster ${movie.title}`}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-4 text-center text-sm text-dim">
              Poster belum ada
            </div>
          )}
        </div>
        <h3 className="mt-2 line-clamp-2 font-bold leading-snug">{movie.title}</h3>
        <p className="mt-1 flex gap-3 text-sm text-dim">
          <span>{formatYear(movie.release_date)}</span>
          <span className="text-bulb">★ {formatRating(movie.vote_average)}</span>
        </p>
      </Link>

      {/* Tombol favorit sengaja di luar Link: tombol di dalam link tidak valid di HTML */}
      <FavoriteButton movie={movie} className="absolute right-2 top-2" />
    </article>
  );
}
```

Kenapa tombol hati tidak ditaruh di dalam `<Link>`? Ada dua alasan. Pertama, `<button>` di dalam `<a>` melanggar aturan HTML. Kedua, klik hati akan ikut membuka halaman detail. Solusinya: tombol dan link bersaudara di dalam `<article className="relative">`, lalu tombol diposisikan `absolute` di pojok kanan atas poster.

Untuk halaman detail, tambahkan import `FavoriteButton` dan tombolnya di dalam `<div className="flex flex-wrap gap-3">`. Selebihnya sama dengan Step 11.

**File: `src/pages/MovieDetailPage.jsx`**

```jsx
import { useNavigate, useParams } from "react-router-dom";
import FavoriteButton from "../components/FavoriteButton.jsx";
import StatusMessage from "../components/StatusMessage.jsx";
import useFetch from "../hooks/useFetch.js";
import { imageUrl, movieDetailUrl } from "../api/tmdb.js";
import { formatRating, formatRuntime, formatYear } from "../utils/format.js";

export default function MovieDetailPage() {
  // [A] Ambil :id dari URL /movie/:id
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: movie, loading, error, retry } = useFetch(movieDetailUrl(id));

  // [B] Kembali ke halaman sebelumnya. Kalau halaman ini dibuka langsung, ke beranda.
  function goBack() {
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate("/");
  }

  const backButton = (
    <button type="button" onClick={goBack} className="mb-6 text-sm font-bold text-dim hover:text-paper">
      ← Kembali
    </button>
  );

  if (error) {
    return (
      <div>
        {backButton}
        <StatusMessage title="Gagal memuat film" message={error}>
          <button
            type="button"
            onClick={retry}
            className="rounded bg-bulb px-5 py-2 font-bold text-ink hover:bg-paper"
          >
            Coba lagi
          </button>
        </StatusMessage>
      </div>
    );
  }

  // [C] Selama loading, atau data lama dari film sebelumnya masih tersimpan
  if (loading || !movie || String(movie.id) !== id) {
    return (
      <div>
        {backButton}
        <div className="flex animate-pulse flex-col gap-8 md:flex-row" aria-busy="true">
          <div className="aspect-[2/3] w-full max-w-64 rounded bg-panel" />
          <div className="flex-1 space-y-4">
            <div className="h-12 w-2/3 rounded bg-panel" />
            <div className="h-4 w-1/3 rounded bg-panel" />
            <div className="h-28 rounded bg-panel" />
          </div>
        </div>
      </div>
    );
  }

  // [D] Siapkan data turunan
  const poster = imageUrl(movie.poster_path);
  const backdrop = imageUrl(movie.backdrop_path, "w1280");
  const cast = movie.credits?.cast.slice(0, 10) ?? [];
  const trailer = movie.videos?.results.find(
    (video) => video.site === "YouTube" && video.type === "Trailer",
  );

  return (
    <div>
      <title>{`${movie.title} | Layar`}</title>
      {backButton}

      {backdrop && (
        <img
          src={backdrop}
          alt=""
          className="mb-8 aspect-[21/9] w-full rounded object-cover opacity-70"
        />
      )}

      <div className="flex flex-col gap-8 md:flex-row">
        {poster ? (
          <img
            src={poster}
            alt={`Poster ${movie.title}`}
            className="w-full max-w-64 self-start rounded ring-1 ring-line"
          />
        ) : (
          <div className="flex aspect-[2/3] w-full max-w-64 items-center justify-center rounded bg-panel text-dim">
            Poster belum ada
          </div>
        )}

        <div className="flex-1 space-y-5">
          <div>
            <h1 className="font-display text-5xl font-extrabold leading-none md:text-6xl">
              {movie.title}
            </h1>
            {movie.tagline && <p className="mt-2 italic text-dim">{movie.tagline}</p>}
          </div>

          <dl className="flex flex-wrap gap-x-8 gap-y-2">
            <div>
              <dt className="text-sm text-dim">Rating</dt>
              <dd className="font-bold text-bulb">★ {formatRating(movie.vote_average)}</dd>
            </div>
            <div>
              <dt className="text-sm text-dim">Tahun</dt>
              <dd className="font-bold">{formatYear(movie.release_date)}</dd>
            </div>
            <div>
              <dt className="text-sm text-dim">Durasi</dt>
              <dd className="font-bold">{formatRuntime(movie.runtime)}</dd>
            </div>
          </dl>

          <ul className="flex flex-wrap gap-2">
            {movie.genres.map((genre) => (
              <li key={genre.id} className="rounded border border-line px-3 py-1 text-sm">
                {genre.name}
              </li>
            ))}
          </ul>

          <p className="max-w-2xl leading-relaxed">
            {movie.overview || "Sinopsis film ini belum tersedia di TMDB."}
          </p>

          <div className="flex flex-wrap gap-3">
            <FavoriteButton movie={movie} withText />
            {trailer && (
              <a
                href={`https://www.youtube.com/watch?v=${trailer.key}`}
                target="_blank"
                rel="noreferrer"
                className="rounded bg-bulb px-4 py-2 font-bold text-ink hover:bg-paper"
              >
                Tonton trailer di YouTube
              </a>
            )}
          </div>
        </div>
      </div>

      {cast.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 font-display text-3xl font-bold">Pemeran</h2>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {cast.map((person) => {
              const photo = imageUrl(person.profile_path, "w185");
              return (
                <li key={person.credit_id} className="flex items-center gap-3">
                  {photo ? (
                    <img
                      src={photo}
                      alt={person.name}
                      loading="lazy"
                      className="h-14 w-14 shrink-0 rounded object-cover"
                    />
                  ) : (
                    <div className="h-14 w-14 shrink-0 rounded bg-panel" />
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold">{person.name}</p>
                    <p className="truncate text-sm text-dim">{person.character}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
```

Objek `movie` di halaman detail punya lebih banyak field daripada di daftar. Itu tidak masalah, karena `toggleFavorite` hanya mengambil 5 field yang dibutuhkan.

### 12.6 Jumlah favorit di Navbar

**File: `src/components/Navbar.jsx`**

```jsx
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
```

Yang baru hanya dua baris: import `useFavorites` dan `({favorites.length})` di menu Favorit. Navbar dan tombol hati sama sekali tidak saling kenal, tapi angka di navbar langsung berubah saat hati diklik, karena keduanya membaca context yang sama.

### 12.7 Halaman Favorit

**File: `src/pages/FavoritesPage.jsx`**

```jsx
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
```

`MovieGrid` dipakai ulang tanpa perubahan. Data favorit punya field yang sama dengan data daftar film, jadi `MovieCard` bisa menggambarnya tanpa fetch ulang ke TMDB.

**Cek:**

- [ ] Setiap kartu punya ikon hati di pojok kanan atas poster.
- [ ] Klik hati. Hati terisi kuning, navbar berubah menjadi "Favorit (1)", dan halaman **tidak** pindah ke detail.
- [ ] Klik hati di dua film lain. Navbar menjadi "Favorit (3)".
- [ ] Refresh halaman, bahkan tutup lalu buka lagi browser. Angka tetap 3 dan hati tetap kuning.
- [ ] Buka menu Favorit. Tampil 3 kartu film tersebut.
- [ ] Klik hati di halaman Favorit. Kartu langsung hilang dari daftar.
- [ ] Hapus semua favorit. Muncul "Belum ada favorit" dengan tombol "Cari film".
- [ ] Di halaman detail ada tombol "Tambah ke favorit". Klik, berubah menjadi "Hapus dari favorit" dan angka navbar bertambah.
- [ ] Tekan `F12`, buka tab **Application**, lalu **Local Storage** > `http://localhost:5173`. Ada key `favorites` berisi array film.

**Kalau Error:**

| Gejala | Penyebab | Solusi |
|---|---|---|
| `useFavorites harus dipakai di dalam <FavoritesProvider>` | Provider belum dipasang | Cek `main.jsx` sesuai Step 12.3 |
| Klik hati membuka halaman detail | `FavoriteButton` ditaruh di dalam `<Link>` | Pindahkan ke luar `<Link>`, tetap di dalam `<article>` |
| Klik hati tidak berubah apa-apa | Memakai `favorites.push()` | Pakai `[...favorites, filmBaru]` |
| Favorit hilang setelah refresh | `setStoredValue` tidak menyimpan ke localStorage | Cek `localStorage.setItem(key, JSON.stringify(newValue))` |
| Error `"[object Object]" is not valid JSON` | Menyimpan tanpa `JSON.stringify` | Hapus key `favorites` di tab Application, perbaiki kode, refresh |
| Semua hati terisi sekaligus | `isFavorite` selalu `true` | Cek `favorites.some((movie) => movie.id === id)` memakai `===` |
| Warning lint `only-export-components` | Component dan hook dicampur dalam satu file | Pisahkan seperti Step 12.2: hook di `FavoritesContext.js`, component di `FavoritesProvider.jsx` |

---

## Step 13: Cek akhir dan build

**Tujuan:** memastikan kode bersih, membuat versi production, dan mengecek semua fitur sekali lagi.

### 13.1 Lint dan build

Hentikan server development dengan `Ctrl + C`, lalu jalankan:

```bash
npm run lint
```

`lint` memeriksa kode untuk kesalahan umum, misalnya hook yang dipanggil di dalam `if`. Kalau tidak ada masalah, tidak ada peringatan atau error yang muncul.

```bash
npm run build
```

`build` membuat versi production di folder `dist/`: kode digabung, dikecilkan, dan siap di-upload ke hosting. Hasil yang diharapkan diakhiri `✓ built in ...`.

Coba jalankan hasil build-nya:

```bash
npm run preview
```

Buka alamat yang muncul (biasanya `http://localhost:4173`). Ini versi yang sama dengan yang akan dilihat pengunjung kalau website di-upload. Di versi ini `StrictMode` tidak menjalankan effect dua kali.

> Kalau suatu saat kamu meng-upload folder `dist/` ke hosting, atur hosting supaya semua URL diarahkan ke `index.html`. Tanpa itu, membuka `/favorites` langsung akan menghasilkan 404 dari server, karena file `favorites` memang tidak ada. Aturannya berbeda di setiap hosting.

### 13.2 Checklist fitur

Jalankan `npm run dev` lagi dan cek semuanya:

**Beranda**

- [ ] 20 film populer tampil dengan poster, judul, tahun, rating.
- [ ] Jumlah total film tampil di kanan judul.
- [ ] Judul tab browser berubah sesuai isi halaman.

**Search**

- [ ] Hasil muncul setelah berhenti mengetik, dengan satu request saja.
- [ ] Kata kunci tersimpan di URL dan bertahan setelah refresh.
- [ ] Kata kunci yang tidak ada hasilnya menampilkan pesan dan tombol "Hapus pencarian".

**Filter**

- [ ] Dropdown kategori, tahun, dan urutan bekerja sendiri-sendiri maupun digabung.
- [ ] Judul halaman menyebut filter yang aktif.
- [ ] "Reset filter" mengembalikan ke film populer.
- [ ] Mengetik di search melepas semua filter. Memilih filter mengosongkan search.

**Pagination**

- [ ] Tombol halaman ada di atas dan di bawah grid, dan keduanya menunjukkan halaman yang sama.
- [ ] Pindah halaman mengubah film dan URL, layar kembali ke atas.
- [ ] Ganti filter atau kata kunci kembali ke halaman 1.
- [ ] Halaman 1 tombol "Sebelumnya" mati, halaman terakhir tombol "Berikutnya" mati.

**Detail**

- [ ] Klik kartu membuka detail lengkap dengan pemeran dan link trailer.
- [ ] "← Kembali" kembali ke daftar dengan keadaan yang sama.

**Favorite**

- [ ] Tombol hati di kartu dan detail bekerja, angka di navbar ikut berubah.
- [ ] Favorit tetap ada setelah browser ditutup dan dibuka lagi.

**Lain-lain**

- [ ] URL asal menampilkan halaman 404.
- [ ] Tampilan rapi di lebar HP (tekan `F12`, klik ikon HP di kiri atas DevTools, pilih ukuran iPhone).
- [ ] Bisa berpindah antar tombol memakai tombol `Tab` di keyboard, dan garis kuning terlihat di elemen yang aktif.
- [ ] Console browser tidak ada error merah.

### 13.3 Tabel error umum

Error yang bisa muncul di step mana pun:

| Gejala | Penyebab | Solusi |
|---|---|---|
| Layar putih kosong | Ada error JavaScript | Buka Console (`F12`). Baris merah pertama biasanya menunjukkan file dan nomor barisnya |
| `Failed to resolve import "..."` | Path import salah, termasuk huruf besar-kecil | Cocokkan path dengan struktur folder di Step 1.2. Windows tidak membedakan huruf besar-kecil, tapi Vite dan hosting membedakan |
| `X is not defined` | Lupa import | Tambahkan baris import di atas file |
| `does not provide an export named 'X'` | Import pakai kurung kurawal untuk `export default`, atau sebaliknya | `export default` di-import tanpa kurung kurawal. `export function` di-import dengan kurung kurawal |
| `Invalid hook call` | Hook dipanggil di luar component atau di dalam `if` / loop | Panggil hook hanya di level atas fungsi component atau custom hook |
| `Too many re-renders` | Mengubah state langsung saat render, misalnya `onClick={setX(1)}` | Bungkus dengan arrow function: `onClick={() => setX(1)}` |
| `Objects are not valid as a React child` | Menampilkan objek atau array langsung di JSX, misalnya `{movie}` | Tampilkan field-nya: `{movie.title}` |
| Perubahan kode tidak muncul di browser | Server mati atau file belum disimpan | Cek terminal `npm run dev` masih jalan dan file sudah disimpan (`Ctrl + S`) |
| `Port 5173 is in use` | Ada server lain yang masih jalan | Tutup terminal lama, atau pakai alamat port lain yang ditampilkan Vite |
| Semua request ke TMDB gagal | API key, internet, atau TMDB diblokir provider | Lihat tabel Kalau Error di Step 6 |

### 13.4 Latihan lanjutan

Latihan ini tidak ada kuncinya di `reactjs-movie-full`. Kerjakan untuk menguji pemahaman:

1. **Filter rating minimal.** Tambah dropdown keempat: semua rating, 6 ke atas, 7 ke atas, 8 ke atas. Petunjuk: simpan di URL sebagai `?min=`, lalu kirim ke parameter `"vote_average.gte"` di `discoverMoviesUrl`.
2. **Hapus semua favorit.** Tambah tombol "Hapus semua" di halaman Favorit. Petunjuk: tambah fungsi baru di `FavoritesProvider` lalu kirim lewat `value`.
3. **Film serupa.** Di halaman detail, tampilkan 5 film serupa. Petunjuk: tambahkan `similar` ke `append_to_response`, lalu pakai `MovieGrid` dengan `movie.similar.results.slice(0, 5)`.
4. **Pemeran lengkap.** Tambah tombol "Lihat semua pemeran" yang menampilkan seluruh `cast`. Petunjuk: `useState(false)` untuk status buka-tutup.
5. **Pencarian per kategori di sisi browser.** Saat search aktif, tambahkan filter kategori yang menyaring 20 hasil search memakai `genre_ids`. Pikirkan: kenapa cara ini kurang ideal dibanding filter dari server?
