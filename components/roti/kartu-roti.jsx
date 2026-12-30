import Link from "next/link";
import { FotoRoti } from "@/components/roti/foto-roti";
import { Harga } from "@/components/roti/harga";

// Kartu roti untuk beranda, menu, dan rekomendasi. Seluruh kartu bisa ditekan.
export function KartuRoti({ roti }) {
  return (
    <Link
      href={`/roti/${roti.slug}`}
      className="kartu-roti group flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
    >
      <FotoRoti
        roti={roti}
        sizes="(min-width: 1024px) 370px, (min-width: 768px) 50vw, 100vw"
        className="aspect-[9/4]"
      />
      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="label-kecil">
          {roti.kategori.nama}
          {roti.sedangPromo && ` / Promo pagi −${roti.persenPromo}%`}
        </p>
        <h3 className="font-heading text-xl font-semibold">{roti.nama}</h3>
        <Harga roti={roti} />
        <span className="mt-auto pt-2 text-sm font-semibold text-primary group-hover:underline">
          {roti.stok > 0 ? "Lihat detail →" : "Stok habis"}
        </span>
      </div>
    </Link>
  );
}

// 1 kolom di HP, 2 di tablet, 3 di desktop.
export function GridRoti({ roti }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {roti.map((r) => (
        <KartuRoti key={r.id} roti={r} />
      ))}
    </div>
  );
}
