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
