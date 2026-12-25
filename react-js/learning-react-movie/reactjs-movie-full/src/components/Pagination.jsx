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
