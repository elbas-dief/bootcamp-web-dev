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
