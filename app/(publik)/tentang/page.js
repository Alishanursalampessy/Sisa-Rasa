import Image from "next/image";
import Link from "next/link";
import { jamTampil } from "@/lib/promo";
import { ambilPromo } from "@/lib/promo-db";
import { kelasTombol } from "@/components/ui/button";

export const metadata = {
  title: "Tentang",
  description: "Cerita, alamat, dan jam buka toko roti Sisarasa di Bandung.",
};

export default async function HalamanTentang() {
  const promo = await ambilPromo();

  return (
    <main className="wadah flex flex-1 flex-col gap-5 py-8">
      <div>
        <p className="label-kecil">Kenali Sisarasa</p>
        <h1 className="font-heading text-4xl font-semibold">
          Roti untuk setiap pagi
        </h1>
        <p className="mt-2 max-w-3xl text-muted-foreground">
          Sisarasa adalah satu toko roti. Pesan dari rumah atau mampir untuk
          mengambil roti langsung dari toko.
        </p>
      </div>

      <div className="grid items-center gap-5 md:grid-cols-[6fr_5fr]">
        <div className="relative aspect-[8/5] overflow-hidden rounded-2xl">
          <Image
            src="/foto/toko.jpg"
            alt="Etalase roti di toko Sisarasa"
            fill
            sizes="(min-width: 768px) 55vw, 100vw"
            className="object-cover"
          />
        </div>

        <section className="kartu flex flex-col items-start gap-3">
          <h2 className="font-heading text-2xl font-semibold">
            Mampir ke toko
          </h2>
          <p className="font-semibold">Jl. Riau, Bandung, Jawa Barat</p>
          <p className="text-sm text-muted-foreground">
            Buka setiap hari, 06.00–19.00 WIB.
            {promo?.aktif &&
              ` Promo Roti Pagi: ${jamTampil(promo.jamMulai)}–${jamTampil(promo.jamSelesai)} WIB.`}
          </p>
          <Link href="/menu" className={kelasTombol()}>
            Jelajahi menu →
          </Link>
        </section>
      </div>
    </main>
  );
}
