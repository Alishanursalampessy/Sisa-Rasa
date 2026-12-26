import Link from "next/link";
import { notFound } from "next/navigation";
import { formatRupiah, formatWaktu } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { wajibLogin } from "@/lib/session";
import { bolehBatal } from "@/lib/status";
import { LangkahStatus } from "@/components/pesanan/langkah-status";
import { TombolStatus } from "@/components/pesanan/tombol-status";
import { kelasTombol } from "@/components/ui/button";

export const metadata = { title: "Lacak pesanan" };

export default async function HalamanLacak({ params }) {
  const user = await wajibLogin();
  const { kode } = await params;
  // Pesanan orang lain diperlakukan seperti tidak ada.
  const pesanan = await prisma.pesanan.findFirst({
    where: { kode, userId: user.id },
    include: { item: { include: { produk: true } } },
  });
  if (!pesanan) notFound();
  const diantar = pesanan.metode === "DIANTAR";

  return (
    <main className="wadah flex flex-1 flex-col gap-5 py-8">
      <div>
        <p className="label-kecil">Pesanan / Detail</p>
        <h1 className="font-heading text-4xl font-semibold">Lacak pesanan</h1>
        <p className="mt-1 text-muted-foreground">
          Pantau persiapan rotimu di sini.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
        <section className="kartu flex flex-col gap-4">
          <div>
            <h2 className="font-heading text-xl font-semibold">
              {pesanan.kode}
            </h2>
            <p className="text-sm text-muted-foreground">
              Dibuat {formatWaktu(pesanan.createdAt)}
            </p>
          </div>
          <LangkahStatus metode={pesanan.metode} status={pesanan.status} />
          {bolehBatal(pesanan.status, false) && (
            <TombolStatus
              id={pesanan.id}
              status="DIBATALKAN"
              variant="outline"
              konfirmasi="Batalkan pesanan ini?"
            >
              Batalkan pesanan
            </TombolStatus>
          )}
        </section>
        <section className="kartu flex h-fit flex-col gap-3 text-sm">
          <h2 className="font-heading text-xl font-semibold">
            {diantar ? "Diantar" : "Ambil di toko"}
          </h2>
          <p className="text-muted-foreground">
            {pesanan.alamatKirim ?? "Sisarasa · Jl. Riau, Bandung"}
          </p>
          <ul className="flex flex-col gap-1.5">
            {pesanan.item.map((i) => (
              <li key={i.produkId} className="flex justify-between gap-3">
                <Link
                  href={`/roti/${i.produk.slug}`}
                  className="hover:underline"
                >
                  {i.produk.nama} × {i.jumlah}
                </Link>
                <span>{formatRupiah(i.hargaSatuan * i.jumlah)}</span>
              </li>
            ))}
            {pesanan.ongkir > 0 && (
              <li className="flex justify-between">
                <span>Ongkir</span>
                <span>{formatRupiah(pesanan.ongkir)}</span>
              </li>
            )}
            <li className="flex justify-between font-semibold">
              <span>Total</span>
              <span>{formatRupiah(pesanan.total)}</span>
            </li>
          </ul>
          <p className="font-semibold">
            {diantar ? "Bayar di tempat (COD)" : "Bayar saat ambil di toko"}
          </p>
          {pesanan.status === "SELESAI" && (
            <p className="text-muted-foreground">
              Tekan nama roti untuk menulis ulasan.
            </p>
          )}
          <Link
            href="/pesanan"
            className={kelasTombol({ variant: "outline", className: "w-fit" })}
          >
            ← Riwayat pesanan
          </Link>
        </section>
      </div>
    </main>
  );
}
