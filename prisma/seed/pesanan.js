import { prisma } from "../../lib/prisma.js";

// [email, metode, status, daftar [slug, jumlah], promo]
const PESANAN = [
  [
    "pembeli@demo.id",
    "AMBIL_DI_TOKO",
    "SELESAI",
    [
      ["croissant-butter", 2],
      ["roti-tawar-gandum", 1],
    ],
    true,
  ],
  [
    "dina@demo.id",
    "AMBIL_DI_TOKO",
    "SELESAI",
    [
      ["kukis-cokelat", 2],
      ["roti-abon", 1],
    ],
    false,
  ],
  ["pembeli@demo.id", "DIANTAR", "DIKIRIM", [["roti-sobek-cokelat", 1]], true],
  ["dina@demo.id", "AMBIL_DI_TOKO", "SIAP_DIAMBIL", [["donat-gula", 3]], true],
  ["dina@demo.id", "AMBIL_DI_TOKO", "DIPROSES", [["bomboloni", 2]], false],
  ["pembeli@demo.id", "AMBIL_DI_TOKO", "DIBUAT", [["bolu-pisang", 1]], false],
];

export async function seedPesanan() {
  for (const [i, [email, metode, status, isi, promo]] of PESANAN.entries()) {
    const kode = `SRS-CONTOH-${String(i + 1).padStart(4, "0")}`;
    if (await prisma.pesanan.findUnique({ where: { kode } })) continue;

    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });
    if (!user) continue;

    const items = [];
    for (const [slug, jumlah] of isi) {
      const roti = await prisma.produk.findUnique({
        where: { slug },
        select: { id: true, harga: true },
      });
      if (!roti) continue;
      const diskon = promo ? Math.round(roti.harga * 0.2) : 0;
      items.push({
        produkId: roti.id,
        jumlah,
        hargaSatuan: roti.harga - diskon,
        diskon,
      });
    }
    if (items.length === 0) continue;

    const subtotal = items.reduce((n, r) => n + (r.hargaSatuan + r.diskon) * r.jumlah, 0);
    const totalDiskon = items.reduce((n, r) => n + r.diskon * r.jumlah, 0);
    const ongkir = metode === "DIANTAR" ? 10000 : 0;

    await prisma.pesanan.create({
      data: {
        kode,
        userId: user.id,
        metode,
        status,
        ongkir,
        subtotal,
        totalDiskon,
        total: subtotal - totalDiskon + ongkir,
        alamatKirim:
          metode === "DIANTAR"
            ? "Rumah: Nadia Putri (081234567890), Jl. Cihapit No. 12, Bandung Wetan, Kota Bandung, Jawa Barat"
            : null,
        item: { create: items },
      },
    });

    console.log("Pesanan:", kode, status);
  }
}