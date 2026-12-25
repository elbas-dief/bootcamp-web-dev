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
