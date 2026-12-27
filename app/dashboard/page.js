import Link from "next/link";

import { JudulHalaman } from "@/components/dashboard/judul-halaman";
import { LencanaStatus } from "@/components/pesanan/lencana-status";
import { kelasTombol } from "@/components/ui/button";
import { awalHariWIB, formatRupiah } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { dalamJamPromo, jamTampil } from "@/lib/promo";
import { ambilPromo } from "@/lib/promo-db";
import { wajibAdmin } from "@/lib/session";
import { LABEL_METODE } from "@/lib/status";

export const metadata = { title: "Ringkasan" };

const BATAS_MENIPIS = 8;
const jumlahkan = (daftar) => daftar.reduce((n, p) => n + p.total, 0);

function Angka({ label, nilai, keterangan }) {
  return (
    <div className="kartu">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="font-heading text-2xl font-semibold">{nilai}</p>
      <p className="text-xs text-muted-foreground">{keterangan}</p>
    </div>
  );
}

function Batang({ label, daftar, semua, warna }) {
  const nilai = jumlahkan(daftar);

  return (
    <div>
      <div className="flex justify-between text-sm font-semibold">
        <span>{label}</span>
        <span>{formatRupiah(nilai)}</span>
      </div>
      <div className="my-1.5 h-2.5 overflow-hidden rounded-full bg-secondary">
        <div
          className={`h-full rounded-full ${warna}`}
          style={{ width: `${semua ? (nilai / semua) * 100 : 0}%` }}
        />
      </div>
      <p className="text-xs text-muted-foreground">{daftar.length} pesanan</p>
    </div>
  );
}

export default async function HalamanRingkasan() {
  const user = await wajibAdmin();
  const [promo, pesanan, menipis, terbaru] = await Promise.all([
    ambilPromo(),
    prisma.pesanan.findMany({
      where: {
        createdAt: { gte: awalHariWIB() },
        status: { not: "DIBATALKAN" },
      },
      include: { item: { select: { jumlah: true } } },
    }),
    prisma.produk.findMany({
      where: { status: "TERBIT", stok: { lte: BATAS_MENIPIS } },
      orderBy: { stok: "asc" },
    }),
    prisma.pesanan.findMany({
      orderBy: { id: "desc" },
      take: 5,
      include: { user: { select: { name: true } } },
    }),
  ]);

  const saatPromo = pesanan.filter(
    (p) => promo && dalamJamPromo(promo, p.createdAt),
  );
  const luarPromo = pesanan.filter((p) => !saatPromo.includes(p));
  const pendapatan = jumlahkan(pesanan);
  const terjual = pesanan
    .flatMap((p) => p.item)
    .reduce((n, i) => n + i.jumlah, 0);

  return (
    <>
      <JudulHalaman
        bagian="Ringkasan"
        judul={`Halo, ${user.name}.`}
        keterangan="Pantau penjualan, promo, dan stok dalam satu tempat."
      >
        <Link href="/dashboard/produk/baru" className={kelasTombol()}>
          + Tambah roti
        </Link>
      </JudulHalaman>

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <Angka
          label="Pendapatan hari ini"
          nilai={formatRupiah(pendapatan)}
          keterangan="Termasuk ongkir"
        />
        <Angka
          label="Pesanan hari ini"
          nilai={pesanan.length}
          keterangan={`${saatPromo.length} pesanan saat promo`}
        />
        <Angka label="Roti terjual" nilai={terjual} keterangan="Semua kategori" />
        <Angka
          label="Stok menipis"
          nilai={`${menipis.length} roti`}
          keterangan={`Stok ${BATAS_MENIPIS} atau kurang`}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[2fr_1fr]">
        <section className="kartu flex flex-col gap-4">
          <h2 className="font-heading text-xl font-semibold">Penjualan hari ini</h2>
          <Batang
            label={
              promo
                ? `Saat promo · ${jamTampil(promo.jamMulai)}–${jamTampil(promo.jamSelesai)} WIB`
                : "Saat promo"
            }
            daftar={saatPromo}
            semua={pendapatan}
            warna="bg-promo"
          />
          <Batang
            label="Di luar jam promo"
            daftar={luarPromo}
            semua={pendapatan}
            warna="bg-primary"
          />
          <Link
            href="/dashboard/promo"
            className={kelasTombol({
              variant: "outline",
              size: "sm",
              className: "w-fit",
            })}
          >
            Atur Promo Roti Pagi
          </Link>
        </section>

        <section className="kartu flex flex-col gap-3">
          <h2 className="font-heading text-xl font-semibold">
            Stok perlu perhatian
          </h2>
          {menipis.length === 0 && (
            <p className="text-sm text-muted-foreground">Semua stok aman.</p>
          )}
          <ul className="flex flex-col gap-2 text-sm">
            {menipis.slice(0, 5).map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-2">
                <Link
                  href={`/dashboard/produk/${r.id}`}
                  className="font-medium hover:underline"
                >
                  {r.nama}
                </Link>
                <span className="rounded-lg bg-secondary px-2 py-1 text-xs font-semibold text-promo-teks">
                  {r.stok === 0 ? "Habis" : `${r.stok} tersisa`}
                </span>
              </li>
            ))}
          </ul>
          <Link
            href="/dashboard/produk"
            className={kelasTombol({
              variant: "outline",
              size: "sm",
              className: "w-fit",
            })}
          >
            Kelola stok roti →
          </Link>
        </section>
      </div>

      <section className="kartu flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-heading text-xl font-semibold">Pesanan terbaru</h2>
          <Link
            href="/dashboard/pesanan"
            className={kelasTombol({ variant: "outline", size: "sm" })}
          >
            Semua pesanan →
          </Link>
        </div>
        {terbaru.length === 0 && (
          <p className="text-sm text-muted-foreground">Belum ada pesanan.</p>
        )}
        <ul className="flex flex-col gap-2 text-sm">
          {terbaru.map((p) => (
            <li
              key={p.id}
              className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 rounded-lg bg-secondary px-3 py-2"
            >
              <Link
                href={`/dashboard/pesanan/${p.id}`}
                className="font-semibold hover:underline"
              >
                {p.kode}
              </Link>
              <span>{p.user.name}</span>
              <span>{LABEL_METODE[p.metode]}</span>
              <span>{formatRupiah(p.total)}</span>
              <LencanaStatus status={p.status} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
} 