# Teori React JS untuk Pemula

File ini berisi teori React yang dipakai saat membangun website film di [README.md](README.md). Langkah pengerjaan project ada di file panduan, sedangkan penjelasan konsepnya ada di sini.

Ada dua cara memakainya:

- **Baca dulu, baru praktik.** Baca Bab 1 sampai Bab 4, mulai panduan, lalu kembali ke sini setiap bertemu konsep baru.
- **Sambil praktik.** Setiap step di panduan punya link ke bab teori yang dipakai.

Contoh kode yang diawali `export default function App()` bisa langsung dicoba: tempel ke `src/App.jsx` di project Vite kosong. Contoh lain hanya potongan untuk dibaca.

---

## Daftar Isi

- [Bab 1: Kenalan dengan React](#bab-1-kenalan-dengan-react)
  - [1.1 Apa itu React](#11-apa-itu-react)
  - [1.2 Masalah yang diselesaikan React](#12-masalah-yang-diselesaikan-react)
  - [1.3 React dipakai untuk apa](#13-react-dipakai-untuk-apa)
  - [1.4 Single Page Application](#14-single-page-application)
- [Bab 2: Cara kerja React](#bab-2-cara-kerja-react)
  - [2.1 Render dan Virtual DOM](#21-render-dan-virtual-dom)
  - [2.2 Kapan React render ulang](#22-kapan-react-render-ulang)
  - [2.3 StrictMode](#23-strictmode)
- [Bab 3: JSX](#bab-3-jsx)
  - [3.1 Aturan JSX](#31-aturan-jsx)
  - [3.2 Nilai JavaScript di dalam JSX](#32-nilai-javascript-di-dalam-jsx)
  - [3.3 Conditional rendering](#33-conditional-rendering)
- [Bab 4: Component dan props](#bab-4-component-dan-props)
  - [4.1 Membuat component](#41-membuat-component)
  - [4.2 Props](#42-props)
  - [4.3 Children](#43-children)
  - [4.4 Export dan import](#44-export-dan-import)
- [Bab 5: List dan key](#bab-5-list-dan-key)
- [Bab 6: State dan event](#bab-6-state-dan-event)
  - [6.1 useState](#61-usestate)
  - [6.2 Kenapa variabel biasa tidak cukup](#62-kenapa-variabel-biasa-tidak-cukup)
  - [6.3 Aturan state](#63-aturan-state)
  - [6.4 Event](#64-event)
  - [6.5 Controlled input](#65-controlled-input)
  - [6.6 Data turunan](#66-data-turunan)
  - [6.7 Lifting state up](#67-lifting-state-up)
- [Bab 7: useEffect](#bab-7-useeffect)
  - [7.1 Apa itu side effect](#71-apa-itu-side-effect)
  - [7.2 Dependency array](#72-dependency-array)
  - [7.3 Cleanup](#73-cleanup)
  - [7.4 Mengambil data dari API](#74-mengambil-data-dari-api)
- [Bab 8: Custom hook](#bab-8-custom-hook)
  - [8.1 Membuat hook sendiri](#81-membuat-hook-sendiri)
  - [8.2 Contoh kasus: debounce](#82-contoh-kasus-debounce)
- [Bab 9: Routing](#bab-9-routing)
  - [9.1 Konsep React Router](#91-konsep-react-router)
  - [9.2 Komponen dan hook router](#92-komponen-dan-hook-router)
  - [9.3 Menyimpan state di URL](#93-menyimpan-state-di-url)
- [Bab 10: Context dan localStorage](#bab-10-context-dan-localstorage)
  - [10.1 Prop drilling](#101-prop-drilling)
  - [10.2 Context](#102-context)
  - [10.3 localStorage](#103-localstorage)
- [Bab 11: Rangkuman](#bab-11-rangkuman)
  - [11.1 Kamus istilah](#111-kamus-istilah)
  - [11.2 Konsep dan tempat pemakaiannya](#112-konsep-dan-tempat-pemakaiannya)
  - [11.3 Uji pemahaman](#113-uji-pemahaman)

---

## Bab 1: Kenalan dengan React

### 1.1 Apa itu React

React adalah **library JavaScript untuk membangun tampilan (UI)**. React dibuat oleh Facebook (sekarang Meta) dan dirilis sebagai open source tahun 2013.

Di React, tampilan website dipecah menjadi potongan kecil bernama **component**. Satu component adalah satu fungsi JavaScript yang mengembalikan tampilan.

```
Halaman Beranda
├── Navbar
├── SearchBar
├── FilterBar
├── MovieGrid
│   ├── MovieCard
│   ├── MovieCard
│   └── MovieCard ... (20 kartu)
└── Pagination
```

`MovieCard` ditulis sekali, lalu dipakai 20 kali dengan data film yang berbeda. Kalau desain kartu berubah, kamu mengubah satu file saja.

React hanya mengurus tampilan, sehingga disebut *library*. Pindah halaman dan styling diurus library lain. Di project film, routing memakai React Router dan styling memakai Tailwind.

### 1.2 Masalah yang diselesaikan React

Ini tombol favorit dengan JavaScript biasa (vanilla). Kamu mengubah DOM satu per satu:

```js
let favorit = false;
const tombol = document.querySelector("#tombol-favorit");
const jumlah = document.querySelector("#jumlah-favorit");

tombol.addEventListener("click", () => {
  favorit = !favorit;
  tombol.textContent = favorit ? "Hapus dari favorit" : "Tambah ke favorit";
  tombol.classList.toggle("aktif", favorit);
  jumlah.textContent = favorit ? "1" : "0";
  // lupa satu baris di sini = tampilan dan data tidak sinkron
});
```

Dengan React, kamu menulis tampilan untuk setiap keadaan data. React yang mengubah DOM:

```jsx
import { useState } from "react";

export default function App() {
  const [favorit, setFavorit] = useState(false);

  return (
    <div>
      <button type="button" onClick={() => setFavorit(!favorit)}>
        {favorit ? "Hapus dari favorit" : "Tambah ke favorit"}
      </button>
      <p>Jumlah favorit: {favorit ? 1 : 0}</p>
    </div>
  );
}
```

| Gaya | Cara berpikir | Contoh |
|---|---|---|
| **Imperatif** | Beri perintah langkah demi langkah | "Ubah teks tombol, tambah class, ubah angka" |
| **Deklaratif** | Jelaskan hasil untuk setiap keadaan | "Kalau favorit, teksnya begini. Kalau tidak, begitu" |

React memakai gaya deklaratif. Kamu mengubah data, lalu semua tampilan yang memakai data itu ikut berubah.

### 1.3 React dipakai untuk apa

React cocok untuk tampilan yang banyak berubah karena interaksi user:

- dashboard admin dan aplikasi internal kantor
- toko online (keranjang, filter produk, checkout)
- aplikasi chat, media sosial, dan streaming
- aplikasi mobile lewat React Native, yang memakai konsep component, props, dan state yang sama

Untuk halaman yang hampir tidak berubah, misalnya profil perusahaan satu halaman, HTML dan CSS biasa sudah cukup.

### 1.4 Single Page Application

Aplikasi React biasanya berupa **Single Page Application (SPA)**:

```
Website biasa:   klik link  ->  server kirim HTML baru              ->  halaman dimuat ulang
SPA (React):     klik link  ->  JavaScript mengganti isi halaman    ->  tanpa muat ulang
```

Browser hanya memuat satu file `index.html`. Setelah itu JavaScript mengganti isi halaman sesuai URL. Data diambil dari API dalam bentuk JSON.

---

## Bab 2: Cara kerja React

### 2.1 Render dan Virtual DOM

**Render** artinya React memanggil fungsi component kamu untuk mengetahui tampilannya. Urutannya:

```
1. Render awal
   React memanggil fungsi component  ->  mendapat gambaran tampilan
                                     ->  membuat DOM asli di browser

2. User klik tombol  ->  setFavorit(true)  ->  state berubah

3. Render ulang
   React memanggil lagi fungsi component  ->  mendapat gambaran baru
   React membandingkan gambaran lama dan baru
   React mengubah bagian DOM yang berbeda saja, misalnya teks tombol
```

Gambaran tampilan itu berupa objek JavaScript biasa dan sering disebut **Virtual DOM**. Proses membandingkan gambaran lama dan baru disebut **reconciliation**.

Karena fungsi component bisa dipanggil berkali-kali, isinya harus aman dipanggil ulang. Jangan mengambil data dari API atau mengubah variabel di luar component langsung di badan fungsi. Tempatnya di event (Bab 6) atau `useEffect` (Bab 7).

### 2.2 Kapan React render ulang

| Pemicu | Contoh |
|---|---|
| State component berubah | `setFavorit(true)` |
| Component induk render ulang | `App` render ulang, `MovieCard` di dalamnya ikut |
| Context yang dibaca berubah | Daftar favorit bertambah, `Navbar` ikut render ulang |

Mengubah variabel biasa (`let x = 1; x = 2;`) tidak memicu render ulang.

Render ulang tidak selalu berarti DOM berubah. Kalau gambaran baru sama dengan yang lama, React tidak menyentuh DOM.

### 2.3 StrictMode

Project Vite membungkus aplikasi dengan `<StrictMode>` di `main.jsx`. Saat development, StrictMode sengaja merender component dua kali dan menjalankan effect satu kali tambahan saat component pertama muncul. Tujuannya memancing bug, misalnya timer yang lupa dibersihkan.

Akibatnya `console.log` bisa muncul dua kali dan request API bisa terlihat dua kali di tab Network. Di versi production hal ini tidak terjadi.

---

## Bab 3: JSX

**Dipraktikkan di:** [Step 3 panduan](README.md#step-3-component-navbar-dan-layout)

### 3.1 Aturan JSX

JSX adalah sintaks mirip HTML di dalam JavaScript. Vite mengubah JSX menjadi pemanggilan fungsi biasa sebelum browser menjalankannya. Karena itu ada beberapa perbedaan dengan HTML:

| Aturan | HTML | JSX |
|---|---|---|
| Atribut class | `class="judul"` | `className="judul"` |
| Tag tanpa pasangan wajib ditutup | `<img src="a.jpg">` | `<img src="a.jpg" />` |
| Satu elemen induk | Boleh banyak elemen sejajar | Bungkus dengan `<div>` atau `<>...</>` |
| Event | `onclick="simpan()"` | `onClick={simpan}` |
| Komentar | `<!-- komentar -->` | `{/* komentar */}` |

`<>...</>` disebut **Fragment**. Fragment membungkus beberapa elemen tanpa menambah tag di HTML.

### 3.2 Nilai JavaScript di dalam JSX

Kurung kurawal `{ }` menyisipkan nilai JavaScript:

```jsx
export default function App() {
  const film = { title: "Laskar Pelangi", year: 2008 };

  return (
    <div>
      <h1>{film.title}</h1>
      <p>Tahun: {film.year}</p>
      <p>Umur film: {new Date().getFullYear() - film.year} tahun</p>
    </div>
  );
}
```

Isi `{ }` harus berupa **ekspresi**, yaitu kode yang menghasilkan nilai: variabel, perhitungan, pemanggilan fungsi, atau ternary. `if` dan `for` tidak bisa ditulis langsung di dalam `{ }`.

Objek tidak bisa ditampilkan langsung. `{film}` menghasilkan error `Objects are not valid as a React child`. Tampilkan field-nya, misalnya `{film.title}`.

### 3.3 Conditional rendering

Conditional rendering artinya menampilkan sesuatu berdasarkan kondisi. Ada tiga cara:

```jsx
export default function App() {
  const loading = false;
  const poster = null;
  const jumlah = 3;

  // Cara 1: early return
  if (loading) return <p>Memuat...</p>;

  return (
    <div>
      {/* Cara 2: ternary, pilih salah satu dari dua tampilan */}
      {poster ? <img src={poster} alt="Poster" /> : <p>Poster belum ada</p>}

      {/* Cara 3: &&, tampilkan atau tidak sama sekali */}
      {jumlah > 0 && <p>{jumlah} film</p>}
    </div>
  );
}
```

Hati-hati dengan angka di sebelah kiri `&&`. `{jumlah && <p>...</p>}` menampilkan angka `0` di layar saat `jumlah` bernilai 0. Tulis `{jumlah > 0 && ...}`.

---

## Bab 4: Component dan props

**Dipraktikkan di:** [Step 3](README.md#step-3-component-navbar-dan-layout) dan [Step 4 panduan](README.md#step-4-kartu-dan-grid-film)

### 4.1 Membuat component

Component adalah fungsi yang mengembalikan JSX. Namanya wajib diawali huruf besar. `<Navbar />` dibaca sebagai component, sedangkan `<navbar />` dibaca sebagai tag HTML.

```jsx
function Judul() {
  return <h1>Film populer</h1>;
}

export default function App() {
  return (
    <div>
      <Judul />
      <Judul />
    </div>
  );
}
```

`Judul` ditulis sekali dan dipakai dua kali.

### 4.2 Props

**Props** adalah data yang dikirim dari component induk ke component anak. Cara menulisnya mirip atribut HTML:

```jsx
function Kartu({ judul, rating }) {
  return (
    <p>
      {judul}, rating {rating}
    </p>
  );
}

export default function App() {
  return (
    <div>
      <Kartu judul="Laskar Pelangi" rating={7.9} />
      <Kartu judul="The Raid" rating={7.6} />
    </div>
  );
}
```

| Bagian | Penjelasan |
|---|---|
| `judul="Laskar Pelangi"` | Props berupa teks boleh memakai tanda kutip |
| `rating={7.9}` | Props selain teks (angka, boolean, array, objek, fungsi) memakai kurung kurawal |
| `function Kartu({ judul, rating })` | Destructuring. Sama dengan `function Kartu(props)` lalu memakai `props.judul` |

Aturan props:

- **Read-only.** Component anak membaca props dan tidak boleh mengubahnya.
- **Mengalir dari atas ke bawah.** Induk mengirim ke anak. Kalau anak perlu memberi tahu induk, induk mengirim fungsi lewat props (lihat [6.7](#67-lifting-state-up)).
- **Boleh punya nilai default.** Contoh: `function Kartu({ judul, rating = 0 })`.

### 4.3 Children

`children` adalah props khusus. Isinya semua yang ditulis di antara tag pembuka dan penutup component:

```jsx
function Kotak({ children }) {
  return <div style={{ border: "1px solid gray", padding: 16 }}>{children}</div>;
}

export default function App() {
  return (
    <Kotak>
      <h2>Judul di dalam kotak</h2>
      <p>Paragraf ini juga menjadi children.</p>
    </Kotak>
  );
}
```

`children` cocok untuk component pembungkus seperti layout, kotak pesan, dan modal.

### 4.4 Export dan import

Satu component biasanya disimpan di satu file. Ada dua cara membagikannya:

| Cara export | Cara import | Dipakai untuk |
|---|---|---|
| `export default function Navbar()` | `import Navbar from "./Navbar.jsx"` | Component, satu per file |
| `export function formatYear()` | `import { formatYear } from "./format.js"` | Beberapa fungsi dalam satu file |

Salah memakai kurung kurawal menghasilkan error `does not provide an export named ...`.

---

## Bab 5: List dan key

**Dipraktikkan di:** [Step 4 panduan](README.md#step-4-kartu-dan-grid-film)

Untuk menampilkan banyak data, ubah array data menjadi array JSX dengan `.map()`:

```jsx
const films = [
  { id: 11, title: "Laskar Pelangi" },
  { id: 12, title: "The Raid" },
  { id: 13, title: "Pengabdi Setan" },
];

export default function App() {
  return (
    <ul>
      {films.map((film) => (
        <li key={film.id}>{film.title}</li>
      ))}
    </ul>
  );
}
```

Setiap elemen hasil `map` butuh props **`key`** yang unik di antara saudaranya. React memakai `key` untuk mengenali item mana yang bertambah, pindah, atau hilang.

| Pilihan key | Boleh? | Alasan |
|---|---|---|
| `film.id` | Ya | Id selalu melekat pada film yang sama |
| Index array | Hanya untuk list yang tidak pernah berubah | Kalau item pertama dihapus, semua index bergeser dan React salah mengenali item |
| `Math.random()` | Tidak | Key berubah setiap render, jadi React membuat ulang semua elemen |

---

## Bab 6: State dan event

**Dipraktikkan di:** [Step 5 panduan](README.md#step-5-latihan-state-dan-event)

### 6.1 useState

**State** adalah data milik component yang bisa berubah, misalnya teks di kotak pencarian. Saat state berubah, React memanggil ulang fungsi component dan tampilannya ikut berubah.

```jsx
const [keyword, setKeyword] = useState("");
//     │         │                     └── nilai awal
//     │         └── fungsi untuk mengubah nilai
//     └── nilai saat ini
```

`useState` adalah **hook**, yaitu fungsi khusus React yang namanya diawali `use`.

Perbedaan props dan state:

| | Props | State |
|---|---|---|
| Asal | Dikirim component induk | Dibuat component itu sendiri |
| Bisa diubah component? | Tidak | Ya, lewat fungsi set |
| Contoh | `movie` di `MovieCard` | Teks di kotak pencarian |

### 6.2 Kenapa variabel biasa tidak cukup

```jsx
export default function App() {
  let jumlah = 0;

  return (
    <button type="button" onClick={() => { jumlah = jumlah + 1; }}>
      Diklik {jumlah} kali
    </button>
  );
}
```

Angka di tombol tetap 0 walau diklik berkali-kali, karena:

1. React tidak tahu `jumlah` berubah, jadi tidak ada render ulang.
2. Kalaupun ada render ulang, baris `let jumlah = 0` dijalankan lagi dan nilainya kembali 0.

Versi yang benar:

```jsx
import { useState } from "react";

export default function App() {
  const [jumlah, setJumlah] = useState(0);

  return (
    <button type="button" onClick={() => setJumlah(jumlah + 1)}>
      Diklik {jumlah} kali
    </button>
  );
}
```

### 6.3 Aturan state

1. **Ubah state lewat fungsi set-nya.** Tulis `setKeyword("batman")`. Menulis `keyword = "batman"` tidak memicu render ulang.
2. **Buat array atau objek baru saat mengubahnya.** React membandingkan referensi. Kalau array lama diubah isinya, React menganggap tidak ada perubahan.
3. **Panggil hook di level atas component.** Jangan memanggil hook di dalam `if`, `for`, atau fungsi lain.
4. **Nilai baru tersedia di render berikutnya.** Setelah `setJumlah(1)`, variabel `jumlah` di fungsi yang sedang berjalan masih bernilai lama.
5. **Pakai bentuk fungsi kalau nilai baru bergantung pada nilai lama.** `setJumlah((lama) => lama + 1)` selalu memakai nilai terbaru.

Cara mengubah array di state:

| Tujuan | Salah | Benar |
|---|---|---|
| Tambah item | `list.push(item)` | `setList([...list, item])` |
| Hapus item | `list.splice(0, 1)` | `setList(list.filter((x) => x.id !== id))` |
| Ubah item | `list[0].title = "B"` | `setList(list.map((x) => (x.id === id ? { ...x, title: "B" } : x)))` |

### 6.4 Event

Event adalah reaksi terhadap aksi user. Nama event ditulis camelCase dan diisi **fungsi**:

```jsx
<button onClick={handleClick}>Simpan</button>          // benar: mengirim fungsi
<button onClick={() => hapus(film.id)}>Hapus</button>  // benar: dibungkus arrow function
<button onClick={hapus(film.id)}>Hapus</button>        // salah: langsung dijalankan saat render
```

| Event | Kapan terjadi |
|---|---|
| `onClick` | Elemen diklik |
| `onChange` | Isi input berubah |
| `onSubmit` | Form dikirim. Panggil `event.preventDefault()` supaya halaman tidak dimuat ulang |

### 6.5 Controlled input

Controlled input adalah input yang nilainya selalu berasal dari state:

```jsx
import { useState } from "react";

export default function App() {
  const [nama, setNama] = useState("");

  return (
    <div>
      <input
        type="text"
        aria-label="Nama"
        value={nama}
        onChange={(event) => setNama(event.target.value)}
      />
      <p>Halo, {nama || "siapa namamu?"}</p>
    </div>
  );
}
```

```
ketik "a"  ->  onChange  ->  setNama("a")  ->  render ulang  ->  value input = "a"
```

Kalau `value` dipasang tanpa `onChange`, input tidak bisa diketik.

Dropdown `<select>` memakai pola yang sama: `value` di `<select>` menentukan `<option>` yang terpilih, dan `onChange` memberi tahu saat user memilih yang lain.

### 6.6 Data turunan

Nilai yang bisa dihitung dari state lain tidak perlu state sendiri:

```jsx
import { useState } from "react";

const films = ["Laskar Pelangi", "The Raid", "Pengabdi Setan"];

export default function App() {
  const [keyword, setKeyword] = useState("");

  // Dihitung ulang setiap render, jadi selalu cocok dengan keyword
  const hasil = films.filter((film) => film.toLowerCase().includes(keyword.toLowerCase()));

  return (
    <div>
      <input
        type="text"
        aria-label="Cari film"
        value={keyword}
        onChange={(event) => setKeyword(event.target.value)}
      />
      <p>{hasil.length} film</p>
      <ul>
        {hasil.map((film) => (
          <li key={film}>{film}</li>
        ))}
      </ul>
    </div>
  );
}
```

Kalau `hasil` dijadikan state, kamu harus ingat mengubah dua state setiap kali user mengetik. Lupa satu, tampilannya salah.

### 6.7 Lifting state up

Kalau dua component butuh data yang sama, taruh state di induk terdekat keduanya. Induk mengirim nilai dan fungsi pengubahnya lewat props:

```jsx
import { useState } from "react";

function KotakCari({ value, onChange }) {
  return (
    <input
      type="text"
      aria-label="Cari"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

function Judul({ keyword }) {
  return <h1>{keyword ? `Hasil pencarian "${keyword}"` : "Film populer"}</h1>;
}

export default function App() {
  const [keyword, setKeyword] = useState("");

  return (
    <div>
      <KotakCari value={keyword} onChange={setKeyword} />
      <Judul keyword={keyword} />
    </div>
  );
}
```

`KotakCari` tidak menyimpan apa pun. Component itu menerima nilai dan memberi tahu induk saat ada perubahan. Di project film, `SearchBar`, `FilterBar`, dan `Pagination` memakai pola ini.

---

## Bab 7: useEffect

**Dipraktikkan di:** [Step 6 panduan](README.md#step-6-ambil-data-dari-tmdb)

### 7.1 Apa itu side effect

Tugas fungsi component adalah menghitung tampilan. Pekerjaan yang berhubungan dengan dunia luar React disebut **side effect**: mengambil data dari API, memasang timer, atau menggeser scroll.

Side effect yang dipicu aksi user ditaruh di event handler. Side effect yang harus jalan karena component tampil atau datanya berubah ditaruh di `useEffect`:

```jsx
useEffect(() => {
  // dijalankan setelah tampilan diperbarui

  return () => {
    // cleanup (opsional)
  };
}, [dependency]);
```

### 7.2 Dependency array

Array di akhir `useEffect` menentukan kapan effect dijalankan ulang:

| Dependency | Kapan effect jalan |
|---|---|
| `[]` | Setelah component pertama kali tampil |
| `[url]` | Setelah pertama kali tampil, lalu setiap kali `url` berubah |
| Tidak ditulis | Setelah setiap render |

Semua props dan state yang dibaca di dalam effect harus masuk dependency array. Kalau tidak, effect memakai nilai lama.

**Loop tanpa akhir** terjadi kalau effect mengubah state yang memicu effect itu lagi:

```jsx
useEffect(() => {
  setJumlah(jumlah + 1); // state berubah -> render -> effect jalan lagi -> state berubah ...
}); // tidak ada dependency array
```

### 7.3 Cleanup

Fungsi yang dikembalikan effect disebut **cleanup**. React menjalankannya sebelum effect berikutnya dan saat component hilang dari layar.

```jsx
import { useEffect, useState } from "react";

export default function App() {
  const [detik, setDetik] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setDetik((lama) => lama + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  return <p>Sudah {detik} detik</p>;
}
```

Tanpa `clearInterval`, timer lama tetap berjalan setelah component hilang. Di StrictMode bug ini langsung terlihat: angkanya naik dua setiap detik.

### 7.4 Mengambil data dari API

Setiap request API punya tiga keadaan yang perlu ditampilkan:

| Keadaan | Yang dilihat user |
|---|---|
| Loading | Kerangka abu-abu atau teks "Memuat" |
| Error | Pesan kesalahan dan tombol coba lagi |
| Berhasil | Data, atau pesan "tidak ditemukan" kalau hasilnya kosong |

Pola dasarnya:

```jsx
useEffect(() => {
  const controller = new AbortController();

  async function load() {
    try {
      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) throw new Error(`Gagal (kode ${res.status})`);
      setData(await res.json());
    } catch (err) {
      if (err.name !== "AbortError") setError(err.message);
    }
  }

  load();
  return () => controller.abort();
}, [url]);
```

| Bagian | Alasan |
|---|---|
| Fungsi `load` di dalam effect | Fungsi effect tidak boleh `async`, karena React mengharapkan cleanup atau tidak ada nilai sama sekali |
| `if (!res.ok)` | `fetch` tidak menganggap status 401 atau 404 sebagai error, jadi harus dicek sendiri |
| `controller.abort()` | Membatalkan request lama saat `url` berganti, supaya jawaban yang terlambat tidak menimpa data baru |

Fetch tidak boleh ditulis langsung di badan component. Setiap render akan mengirim request, hasilnya mengubah state, dan state memicu render lagi tanpa henti.

---

## Bab 8: Custom hook

**Dipraktikkan di:** [Step 6](README.md#step-6-ambil-data-dari-tmdb) (`useFetch`) dan [Step 8 panduan](README.md#step-8-fitur-search) (`useDebounce`)

### 8.1 Membuat hook sendiri

**Custom hook** adalah fungsi buatan sendiri yang namanya diawali `use` dan memakai hook lain di dalamnya. Gunanya memakai ulang logika di beberapa component.

```jsx
import { useState } from "react";

function useToggle(nilaiAwal = false) {
  const [nyala, setNyala] = useState(nilaiAwal);

  function toggle() {
    setNyala((lama) => !lama);
  }

  return [nyala, toggle];
}

export default function App() {
  const [menuTerbuka, toggleMenu] = useToggle();
  const [modeGelap, toggleMode] = useToggle(true);

  return (
    <div>
      <button type="button" onClick={toggleMenu}>
        Menu: {menuTerbuka ? "terbuka" : "tertutup"}
      </button>
      <button type="button" onClick={toggleMode}>
        Mode gelap: {modeGelap ? "nyala" : "mati"}
      </button>
    </div>
  );
}
```

`useToggle` dipakai dua kali dan setiap pemakaian punya state sendiri. Custom hook berbagi **logika**, sedangkan datanya terpisah. Untuk berbagi data, pakai Context (Bab 10).

Perbedaan component dan custom hook: component mengembalikan JSX, custom hook mengembalikan data atau fungsi.

### 8.2 Contoh kasus: debounce

Kalau setiap huruf di kotak pencarian memicu request, mengetik "batman" mengirim 6 request. **Debounce** menunggu sampai user berhenti mengetik, misalnya 500 ms, lalu mengirim satu request.

```
Ketik:            b    a    t    m    a    n
Waktu (ms):       0   100  200  300  400  500 .............. 1000
Tanpa debounce:   6 request
Dengan debounce:  1 request "batman" di ms ke-1000
```

Debounce memakai `setTimeout` dan cleanup effect:

```
ketik "b"   ->  pasang timer 500 ms
ketik "ba"  ->  cleanup membatalkan timer lama  ->  pasang timer baru
berhenti    ->  timer terakhir selesai  ->  nilai "batman" dipakai
```

Kode lengkapnya ditulis di Step 8 panduan sebagai hook `useDebounce`.

---

## Bab 9: Routing

**Dipraktikkan di:** [Step 7](README.md#step-7-routing-banyak-halaman) dan [Step 8 panduan](README.md#step-8-fitur-search)

### 9.1 Konsep React Router

React tidak punya fitur pindah halaman bawaan. React Router mencocokkan URL dengan component halaman:

```
URL di browser          Halaman yang ditampilkan
/                  ->   HomePage
/movie/550         ->   MovieDetailPage   (550 dibaca sebagai :id)
/favorites         ->   FavoritesPage
/apa-saja-lain     ->   NotFoundPage      (path "*")
```

`<a href>` membuat browser memuat ulang seluruh halaman, sehingga semua state hilang. `<Link>` dari React Router mengganti URL dan isi halaman tanpa muat ulang. Untuk link ke website lain, tetap pakai `<a>`.

### 9.2 Komponen dan hook router

| Nama | Fungsi |
|---|---|
| `BrowserRouter` | Membungkus aplikasi supaya routing aktif |
| `Routes` dan `Route` | Daftar pasangan path dan halaman |
| `Outlet` | Tempat halaman anak ditampilkan di dalam layout |
| `Link` | Pindah halaman tanpa muat ulang |
| `NavLink` | `Link` yang tahu apakah halamannya sedang dibuka |
| `useParams` | Membaca bagian dinamis URL, misalnya `:id` |
| `useSearchParams` | Membaca dan mengubah query string, misalnya `?q=batman` |
| `useNavigate` | Pindah halaman lewat kode |
| `useLocation` | Membaca informasi URL yang sedang dibuka |

Nilai dari URL selalu berupa **teks**. Untuk `/movie/550`, `id` bernilai `"550"`. Membandingkannya dengan angka memakai `===` menghasilkan `false`, jadi ubah dulu dengan `Number(id)` atau `String(movie.id)`.

### 9.3 Menyimpan state di URL

Kata kunci pencarian bisa disimpan dengan `useState`, tapi hilang saat halaman di-refresh. Kalau disimpan di URL:

- refresh tidak menghapus pencarian
- link hasil pencarian bisa dibagikan
- tombol Back kembali ke keadaan sebelumnya

Cara pakainya mirip `useState`:

```jsx
const [searchParams, setSearchParams] = useSearchParams();

searchParams.get("q");           // baca: "batman" dari /?q=batman
setSearchParams({ q: "batman" }); // tulis: URL menjadi /?q=batman
```

| Jenis data | Simpan di |
|---|---|
| Kata kunci, filter, nomor halaman | URL |
| Menu terbuka atau tertutup | `useState` |
| Data favorit yang harus tetap ada besok | `localStorage` atau database |

---

## Bab 10: Context dan localStorage

**Dipraktikkan di:** [Step 12 panduan](README.md#step-12-fitur-favorite)

### 10.1 Prop drilling

Data favorit di project film dibutuhkan di tempat yang berjauhan:

```
App
└── Layout
    ├── Navbar                          butuh jumlah favorit
    ├── HomePage
    │   └── MovieGrid
    │       └── MovieCard
    │           └── FavoriteButton      butuh status dan fungsi toggle
    ├── MovieDetailPage
    │   └── FavoriteButton              butuh status dan fungsi toggle
    └── FavoritesPage                   butuh daftar favorit
```

Dengan props, data harus dioper dari `App` sampai `FavoriteButton`. `Layout`, `HomePage`, dan `MovieGrid` ikut menerima props yang tidak mereka pakai. Keadaan ini disebut **prop drilling**.

### 10.2 Context

Context membuat data bisa dibaca component mana pun di bawah Provider tanpa dioper lewat props. Ada tiga langkah:

```jsx
import { createContext, useContext, useState } from "react";

// 1. Buat wadahnya
const TemaContext = createContext(null);

// 2. Provider mengisi wadah dan membungkus component lain
function TemaProvider({ children }) {
  const [tema, setTema] = useState("gelap");

  function gantiTema() {
    setTema(tema === "gelap" ? "terang" : "gelap");
  }

  return <TemaContext.Provider value={{ tema, gantiTema }}>{children}</TemaContext.Provider>;
}

// 3. Component mana pun di dalam Provider bisa membaca
function TombolTema() {
  const { tema, gantiTema } = useContext(TemaContext);
  return (
    <button type="button" onClick={gantiTema}>
      Tema: {tema}
    </button>
  );
}

export default function App() {
  return (
    <TemaProvider>
      <TombolTema />
    </TemaProvider>
  );
}
```

Saat `value` berubah, semua component yang membaca context itu render ulang. Pakai Context untuk data yang dibutuhkan banyak component berjauhan, misalnya user yang login, tema, atau favorit. Kalau data hanya turun satu atau dua tingkat, props lebih sederhana.

### 10.3 localStorage

State hilang saat halaman di-refresh. **localStorage** adalah penyimpanan di browser user yang tetap ada setelah browser ditutup. Ukurannya sekitar 5 MB.

```js
localStorage.setItem("favorites", JSON.stringify([{ id: 1, title: "A" }])); // simpan
JSON.parse(localStorage.getItem("favorites")); // baca
```

localStorage hanya menyimpan teks. `JSON.stringify` mengubah array menjadi teks, dan `JSON.parse` mengembalikannya.

Batasannya:

- Data terpisah per browser dan per perangkat. Favorit di laptop tidak muncul di HP.
- Mengubah localStorage tidak memicu render ulang. Karena itu nilainya tetap harus disimpan di state juga.
- Jangan menyimpan password atau data rahasia, karena semua JavaScript di halaman bisa membacanya.

---

## Bab 11: Rangkuman

### 11.1 Kamus istilah

| Istilah | Arti singkat | Bab |
|---|---|---|
| Component | Fungsi yang mengembalikan tampilan | [4](#bab-4-component-dan-props) |
| JSX | Sintaks mirip HTML di dalam JavaScript | [3](#bab-3-jsx) |
| Render | React memanggil fungsi component | [2](#bab-2-cara-kerja-react) |
| Props | Data dari induk ke anak, read-only | [4](#bab-4-component-dan-props) |
| Key | Penanda unik item di dalam list | [5](#bab-5-list-dan-key) |
| State | Data milik component yang bisa berubah | [6](#bab-6-state-dan-event) |
| Hook | Fungsi khusus React yang diawali `use` | [6](#bab-6-state-dan-event) |
| Effect | Kode yang berhubungan dengan dunia luar React | [7](#bab-7-useeffect) |
| Custom hook | Hook buatan sendiri | [8](#bab-8-custom-hook) |
| Routing | Menampilkan halaman sesuai URL | [9](#bab-9-routing) |
| Context | Berbagi data tanpa mengoper props berlapis | [10](#bab-10-context-dan-localstorage) |

### 11.2 Konsep dan tempat pemakaiannya

| Konsep | Dipakai di project film |
|---|---|
| Props | `MovieCard`, `MovieGrid`, `SearchBar`, `FilterBar`, `Pagination` |
| `children` | `StatusMessage`, `FavoritesProvider` |
| List dan key | `MovieGrid`, `FilterBar`, `Pagination` |
| Conditional rendering | `HomePage`, `MovieDetailPage`, `FavoritesPage` |
| `useState` | `useFetch`, `useDebounce`, `useLocalStorage` |
| Controlled input | `SearchBar`, `FilterBar` |
| Data turunan | `heading` dan `totalPages` di `HomePage` |
| Lifting state up | `HomePage` memegang `q`, `genre`, `year`, `sort`, dan `page` |
| `useEffect` dan cleanup | `useFetch`, `useDebounce` |
| Custom hook | `useFetch`, `useDebounce`, `useLocalStorage`, `useFavorites` |
| Routing | `App`, `Layout`, `Navbar`, `MovieCard` |
| State di URL | `HomePage` |
| Context | `FavoritesContext`, `FavoritesProvider` |

### 11.3 Uji pemahaman

Jawab dengan kata-katamu sendiri tanpa melihat materi. Kalau belum bisa, baca lagi bab di kolom kanan.

| Pertanyaan | Bab |
|---|---|
| Apa yang terjadi di React setelah `setKeyword("batman")` dipanggil? | 2, 6 |
| Kenapa `{jumlah && <p>...</p>}` bisa menampilkan angka 0? | 3 |
| Apa perbedaan props dan state? | 4, 6 |
| Kenapa index array kurang aman dijadikan `key`? | 5 |
| Kenapa `favorites.push(film)` tidak mengubah tampilan? | 6 |
| Kapan effect dengan dependency `[url]` dijalankan? | 7 |
| Apa gunanya cleanup di `useDebounce`? | 7, 8 |
| Dua component memakai custom hook yang sama. Apakah state-nya ikut dibagi? | 8 |
| Kenapa kata kunci pencarian disimpan di URL? | 9 |
| Kapan Context lebih cocok daripada props? | 10 |
