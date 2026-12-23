export default function Navbar() {
  return (
    <header className="border-b border-line">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <a href="/" className="font-display text-3xl font-extrabold tracking-wide text-bulb">
          Layar
        </a>

        <div className="flex items-center gap-6 font-bold">
          <a href="/" className="text-paper">
            Beranda
          </a>
          <a href="/favorites" className="text-dim hover:text-paper">
            Favorit
          </a>
        </div>
      </nav>
    </header>
  );
}
