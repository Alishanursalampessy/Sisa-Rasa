// Tampil selama daftar provinsi diambil dari API wilayah.
export default function MemuatWilayah() {
  return (
    <section className="kartu" role="status">
      <p className="text-muted-foreground">Memuat data wilayah...</p>
      <div className="mt-4 h-48 animate-pulse rounded-xl bg-secondary" />
    </section>
  );
}
