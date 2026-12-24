import { cache } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ambilRoti } from "@/lib/produk";
import { getSession } from "@/lib/session";
import { ambilUlasan } from "@/lib/ulasan";
import { TombolTambah } from "@/components/keranjang/tombol-tambah";
import { FotoRoti } from "@/components/roti/foto-roti";
import { Harga } from "@/components/roti/harga";
import { kelasTombol } from "@/components/ui/button";
import { BagianUlasan } from "@/components/ulasan/bagian-ulasan";

const roti = cache(ambilRoti);

export async function generateMetadata({ params }) {
  const data = await roti((await params).slug);

  return data
    ? { title: data.nama, description: data.deskripsi }
    : { title: "Roti tidak ditemukan" };
}

export default async function HalamanRoti({ params }) {
  const { slug } = await params;
  const [data, session] = await Promise.all([roti(slug), getSession()]);

  if (!data) notFound();

  const { ulasan, rataRata, jumlah } = await ambilUlasan(data.id);

  return (
    <main className="wadah flex flex-1 flex-col gap-5 py-6">
      <Link
        href="/menu"
        className={kelasTombol({ variant: "outline", className: "w-fit" })}
      >
        ← Kembali ke menu
      </Link>

      <div className="grid gap-6 md:grid-cols-2">
        <FotoRoti
          roti={data}
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="aspect-[3/2] rounded-2xl"
        />

        <div className="flex flex-col gap-4">
          <p className="label-kecil">
            {data.kategori.nama}{" "}
            {data.sedangPromo && `/ Promo pagi -${data.persenPromo}%`}
          </p>

          <h1 className="font-heading text-4xl font-semibold lg:text-5xl">
            {data.nama}
          </h1>

          <p className="text-muted-foreground">{data.deskripsi}</p>

          <Harga roti={data} className="text-2xl" />

          <p className="text-sm font-semibold text-sukses">
            {data.stok > 0 ? `Tersedia ${data.stok}` : "Stok habis"}
            {jumlah > 0 &&
              ` · ★ ${rataRata.toFixed(1).replace(".", ",")} dari ${jumlah} ulasan`}
          </p>

          <div className="rounded-xl bg-secondary p-4 text-sm">
            <p className="font-semibold">Diantar atau ambil di toko</p>
            <p className="text-muted-foreground">
              Ambil di Bandung mulai pukul 06.00 WIB.
            </p>
          </div>

          <TombolTambah
            produkId={data.id}
            stok={data.stok}
            sudahLogin={Boolean(session)}
          />
        </div>
      </div>

      <BagianUlasan
        produkId={data.id}
        ulasan={ulasan}
        user={session?.user}
      />
    </main>
  );
}
