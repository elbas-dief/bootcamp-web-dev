import { Link } from "react-router-dom";
import StatusMessage from "../components/StatusMessage.jsx";

export default function NotFoundPage() {
  return (
    <>
      <title>Halaman tidak ada | Layar</title>
      <StatusMessage title="Halaman tidak ada" message="Alamat ini tidak ada di website Layar.">
        <Link to="/" className="rounded bg-bulb px-5 py-2 font-bold text-ink hover:bg-paper">
          Kembali ke beranda
        </Link>
      </StatusMessage>
    </>
  );
}
