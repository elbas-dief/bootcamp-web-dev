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
