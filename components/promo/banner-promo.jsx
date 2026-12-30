import Image from "next/image";
import Link from "next/link";
import {
  jamTampil,
  keMenit,
  menitWIB,
  promoBerlaku,
  sisaPromo,
} from "@/lib/promo";
import { ambilPromo } from "@/lib/promo-db";
import { HitungMundur } from "@/components/promo/hitung-mundur";
import { kelasTombol } from "@/components/ui/button";

// Banner besar di beranda. Isinya berubah menurut jam promo di server.
export async function BannerPromo() {
  const promo = await ambilPromo();
  const berlaku = promoBerlaku(promo);
  const mulai = promo && jamTampil(promo.jamMulai);
  const hari =
    promo && menitWIB() < keMenit(promo.jamMulai) ? "hari ini" : "besok";

  return (
    <section className="grid overflow-hidden rounded-3xl bg-kopi text-primary-foreground md:grid-cols-[5fr_6fr]">
      <div className="banner-teks flex flex-col items-start gap-4 p-6 md:p-8">
        <h1 className="font-heading text-4xl leading-tight font-semibold lg:text-5xl">
          Pagi hangat, roti baru matang.
        </h1>
        {berlaku ? (
          <>
            <p>
              Hemat {promo.persenDiskon}% untuk roti pilihan yang dipanggang
              pagi ini.
            </p>
            <p className="flex items-baseline gap-2 text-sm">
              <HitungMundur sisa={sisaPromo(promo)} /> lagi · hingga{" "}
              {jamTampil(promo.jamSelesai)} WIB
            </p>
          </>
        ) : (
          <p>
            {promo?.aktif
              ? `Promo Roti Pagi buka lagi ${hari} pukul ${mulai} WIB.`
              : "Dipanggang setiap pagi di Bandung."}
          </p>
        )}
        <Link
          href={promo?.aktif ? "/menu?promo=pagi" : "/menu"}
          className={kelasTombol({
            className: "bg-butter text-foreground hover:bg-butter/85",
          })}
        >
          {promo?.aktif ? "Lihat roti promo →" : "Lihat menu roti →"}
        </Link>
      </div>
      <div className="relative min-h-52 overflow-hidden">
        <Image
          src="/foto/croissant-butter.jpg"
          alt="Croissant butter bertabur gula halus"
          fill
          preload
          sizes="(min-width: 768px) 55vw, 100vw"
          className="banner-foto object-cover"
        />
      </div>
    </section>
  );
}