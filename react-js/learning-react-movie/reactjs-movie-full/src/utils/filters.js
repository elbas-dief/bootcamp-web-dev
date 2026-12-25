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
