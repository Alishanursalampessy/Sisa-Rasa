import { ambilKategori, ambilMenu } from "@/lib/produk";
import { FilterMenu } from "@/components/roti/filter-menu";
import { GridRoti } from "@/components/roti/kartu-roti";

export const metadata = {
  title: "Menu roti",
  description: "Semua roti Sisarasa, dari roti tawar sampai pastry.",
};

export default async function HalamanMenu({ searchParams }) {
  // Kunci yang ditulis dua kali di alamat menjadi array, jadi hanya teks yang dipakai.
  const teks = (nilai) => (typeof nilai === "string" ? nilai : "");
  const query = await searchParams;
  const cari = teks(query.cari).trim();
  const promo = teks(query.promo);

  const [kategori, roti] = await Promise.all([
    ambilKategori(),
    ambilMenu({
      cari,
      kategori: teks(query.kategori),
      promo,
    }),
  ]);

  return (
    <main className="wadah flex flex-1 flex-col gap-5 py-8">
      <div>
        <p className="label-kecil">Etalase / Toko roti Sisarasa</p>
        <h1 className="font-heading text-4xl font-semibold">Menu roti</h1>
        <p className="mt-2 text-muted-foreground">
          Dari roti pagi yang ringan sampai camilan sore.
        </p>
      </div>

      <FilterMenu kategori={kategori} />

      <p role="status" className="text-sm font-medium">
        {cari
          ? `${roti.length} hasil untuk “${cari}”`
          : `${roti.length} roti ${promo === "pagi" ? "ikut promo pagi" : "tersedia"}`}
      </p>

      {roti.length > 0 ? (
        <GridRoti roti={roti} />
      ) : (
        <p className="kartu">
          Tidak ada roti yang cocok. Coba kata lain atau pilih Semua.
        </p>
      )}
    </main>
  );
}