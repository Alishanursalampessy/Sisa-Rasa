export function Pemberitahuan({ pesan, jenis = "info", children }) {
  const isi = pesan ?? children;
  if (!isi) return null;
  const warna =
    jenis === "error"
      ? "border-red-300 bg-red-50 text-red-700"
      : jenis === "sukses"
      ? "border-green-300 bg-green-50 text-green-700"
      : "border-amber-300 bg-amber-50 text-amber-800";

  return (
    <div className={`rounded-md border px-3 py-2 text-sm ${warna}`}>
      {isi}
    </div>
  );
}
