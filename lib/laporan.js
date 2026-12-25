import { awalHariWIB, tanggalWIB } from "@/lib/format";
import { prisma } from "@/lib/prisma";

const HARI = 24 * 60 * 60 * 1000;
const MAKS_HARI = 92;

// "2026-02-31" ditolak: tanggal yang tidak ada berubah saat dibaca ulang.
const sah = (t) =>
  /^\d{4}-\d{2}-\d{2}$/.test(t) &&
  !Number.isNaN(Date.parse(t)) &&
  new Date(t).toISOString().startsWith(t);

// Baca periode dari alamat. Kosong berarti 7 hari terakhir.
export function bacaPeriode({ dari, sampai }) {
  const akhir = sampai || tanggalWIB();
  if (!sah(akhir)) return { error: "Tanggal tidak valid" };
  const awal =
    dari || tanggalWIB(new Date(awalHariWIB(akhir).getTime() - 6 * HARI));
  if (!sah(awal)) return { error: "Tanggal tidak valid" };
  const jumlahHari = (Date.parse(akhir) - Date.parse(awal)) / HARI + 1;
  if (jumlahHari < 1)
    return { error: "Tanggal mulai harus sebelum tanggal akhir" };
  if (jumlahHari > MAKS_HARI)
    return { error: `Periode laporan paling lama ${MAKS_HARI} hari` };
  return { dari: awal, sampai: akhir, jumlahHari };
}

export async function ambilLaporan({ dari, sampai, jumlahHari }) {
  const mulai = awalHariWIB(dari);
  const pesanan = await prisma.pesanan.findMany({
    where: {
      status: { not: "DIBATALKAN" },
      createdAt: {
        gte: mulai,
        lt: new Date(awalHariWIB(sampai).getTime() + HARI),
      },
    },
    select: {
      total: true,
      totalDiskon: true,
      createdAt: true,
      item: { select: { jumlah: true } },
    },
  });
  const perHari = Array.from({ length: jumlahHari }, (_, i) => ({
    tanggal: tanggalWIB(new Date(mulai.getTime() + i * HARI)),
    pesanan: 0,
    pendapatan: 0,
  }));
  const cari = new Map(perHari.map((h) => [h.tanggal, h]));
  for (const p of pesanan) {
    const hari = cari.get(tanggalWIB(p.createdAt));
    hari.pesanan += 1;
    hari.pendapatan += p.total;
  }
  return {
    perHari,
    pendapatan: pesanan.reduce((n, p) => n + p.total, 0),
    diskon: pesanan.reduce((n, p) => n + p.totalDiskon, 0),
    transaksi: pesanan.length,
    terjual: pesanan.flatMap((p) => p.item).reduce((n, i) => n + i.jumlah, 0),
  };
}
