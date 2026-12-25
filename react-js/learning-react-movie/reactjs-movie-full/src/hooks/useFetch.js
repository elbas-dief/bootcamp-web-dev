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
