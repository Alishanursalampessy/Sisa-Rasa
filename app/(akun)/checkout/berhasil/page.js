import Link from "next/link";
import { notFound } from "next/navigation";
import { formatRupiah } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { wajibLogin } from "@/lib/session";
import { kelasTombol } from "@/components/ui/button";

export const metadata = { title: "Pesanan berhasil" };

export default async function HalamanBerhasil({ searchParams }) {
  const user = await wajibLogin();
  const { kode } = await searchParams;
  const pesanan = await prisma.pesanan.findFirst({
    where: { kode: String(kode), userId: user.id },
    include: { item: { include: { produk: true } } },
  });
  if (!pesanan) notFound();
  const diantar = pesanan.metode === "DIANTAR";

  return (
    <main className="wadah flex flex-1 flex-col gap-5 py-8">
      <div>
        <p className="label-kecil">03 / Pesan roti</p>
        <h1 className="font-heading text-4xl font-semibold">
          Pesanan berhasil dibuat.
        </h1>
        <p className="mt-1 text-muted-foreground">
          Terima kasih sudah pesan di Sisarasa!
        </p>
      </div>
      <section className="kartu flex max-w-xl flex-col items-start gap-3">
        <span className="rounded-lg bg-sukses-latar px-2.5 py-1 text-xs font-semibold text-sukses">
          ✓ Pesanan dibuat
        </span>
        <p className="text-2xl font-semibold">{pesanan.kode}</p>
        <p className="font-semibold">
          {pesanan.item.map((i) => `${i.produk.nama} × ${i.jumlah}`).join(", ")}{" "}
          · {formatRupiah(pesanan.total)}
        </p>
        <p className="text-sm text-muted-foreground">
          {diantar
            ? `Bayar ${formatRupiah(pesanan.total)} saat pesanan diterima (COD).`
            : "Bayar saat ambil di toko. Simpan nomor pesanan untuk ditunjukkan saat mengambil roti."}
        </p>
        <Link href={`/pesanan/${pesanan.kode}`} className={kelasTombol()}>
          Lacak pesanan →
        </Link>
        <Link href="/menu" className={kelasTombol({ variant: "outline" })}>
          Kembali ke menu
        </Link>
      </section>
    </main>
  );
}
