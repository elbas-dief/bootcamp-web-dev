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
