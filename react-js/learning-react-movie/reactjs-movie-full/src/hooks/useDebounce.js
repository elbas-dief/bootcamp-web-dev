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
