import { prisma } from "@/lib/prisma";
import { hitungHarga } from "@/lib/promo";
import { ambilPromo } from "@/lib/promo-db";

// Jumlahkan harga semua item. Dipakai keranjang dan checkout, supaya angkanya selalu sama.
// Setiap item berisi { jumlah, produk }.
export function hitungTotal(item, promo, waktu = new Date()) {
  const rincian = item.map(({ jumlah, produk }) => {
    const {
      harga,
      diskon,
      promo: sedangPromo,
    } = hitungHarga(produk, promo, waktu);
    return { produk, jumlah, hargaSatuan: harga, diskon, sedangPromo };
  });

  const subtotal = rincian.reduce((n, r) => n + r.produk.harga * r.jumlah, 0);
  const totalDiskon = rincian.reduce((n, r) => n + r.diskon * r.jumlah, 0);

  return { rincian, subtotal, totalDiskon, total: subtotal - totalDiskon };
}

// Isi keranjang satu user beserta harga saat ini. Roti yang sudah DRAFT tidak ikut.
export async function ambilKeranjang(userId) {
  const [promo, item] = await Promise.all([
    ambilPromo(),
    prisma.itemKeranjang.findMany({
      where: { userId, produk: { status: "TERBIT" } },
      orderBy: { createdAt: "asc" },
      include: { produk: true },
    }),
  ]);

  return {
    ...hitungTotal(item, promo),
    persenPromo: promo?.persenDiskon ?? 0,
    jamSelesai: promo?.jamSelesai ?? null,
  };
}
