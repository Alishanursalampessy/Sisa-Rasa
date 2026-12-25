import { tanggalWIB } from "@/lib/format";
import { hitungTotal } from "@/lib/keranjang";
import { hitungOngkir } from "@/lib/ongkir";
import { prisma } from "@/lib/prisma";
import { ambilPromo } from "@/lib/promo-db";

// Kesalahan yang pesannya boleh ditampilkan ke pembeli (dibalas 400).
export class PesananGagal extends Error {}

export async function buatPesanan(
  userId,
  { metode, alamatId, catatan, totalTampil },
) {
  const promo = await ambilPromo();
  const waktu = new Date();

  return prisma.$transaction(async (tx) => {
    const item = await tx.itemKeranjang.findMany({
      where: { userId, produk: { status: "TERBIT" } },
      orderBy: { produkId: "asc" },
      include: { produk: true },
    });

    const { count } = await tx.itemKeranjang.deleteMany({
      where: { userId, produkId: { in: item.map((i) => i.produkId) } },
    });

    if (item.length === 0 || count !== item.length) {
      throw new PesananGagal("Keranjang kosong");
    }

    let alamatKirim = null;
    let ongkir = 0;

    if (metode === "DIANTAR") {
      const a =
        alamatId &&
        (await tx.alamat.findFirst({ where: { id: alamatId, userId } }));
      if (!a) throw new PesananGagal("Pilih alamat pengiriman dulu");

      ongkir = hitungOngkir(a.kota);
      if (ongkir === null) {
        throw new PesananGagal(
          `Kami belum bisa mengantar ke ${a.kota}. Pilih ambil di toko`,
        );
      }

      alamatKirim = `${a.label}: ${a.penerima} (${a.noHp}), ${a.detail}, ${a.kecamatan}, ${a.kota}, ${a.provinsi}`;
    }

    const { rincian, subtotal, totalDiskon, total } = hitungTotal(
      item,
      promo,
      waktu,
    );

    if (totalTampil !== undefined && totalTampil !== total + ongkir) {
      throw new PesananGagal(
        "Harga atau isi keranjang baru saja berubah. Periksa lagi totalnya, lalu pesan ulang",
      );
    }

    for (const { produk, jumlah } of rincian) {
      const kurang = await tx.produk.updateMany({
        where: { id: produk.id, stok: { gte: jumlah } },
        data: { stok: { decrement: jumlah } },
      });
      if (kurang.count === 0) {
        throw new PesananGagal(`Stok ${produk.nama} tidak cukup`);
      }
    }

    const { id } = await tx.pesanan.create({
      data: {
        kode: crypto.randomUUID(), // diganti di bawah, setelah id diketahui
        userId,
        metode,
        alamatKirim,
        catatan: catatan || null,
        ongkir,
        subtotal,
        totalDiskon,
        total: total + ongkir,
        item: {
          create: rincian.map((r) => ({
            produkId: r.produk.id,
            jumlah: r.jumlah,
            hargaSatuan: r.hargaSatuan,
            diskon: r.diskon,
          })),
        },
      },
    });

    const kode = `SRS-${tanggalWIB(waktu).replaceAll("-", "")}-${String(id).padStart(4, "0")}`;

    return tx.pesanan.update({
      where: { id },
      data: { kode },
      include: { item: { include: { produk: true } } },
    });
  });
}
// Ubah status satu pesanan. Syarat status lama membuat dua klik bersamaan tidak saling menimpa. 
export async function ubahStatus(pesanan, status) { 
  return prisma.$transaction(async (tx) => { 
    const { count } = await tx.pesanan.updateMany({ where: { id: pesanan.id, status: pesanan.status 
}, data: { status } }); 
    if (count === 0) throw new PesananGagal("Status pesanan baru saja berubah, muat ulang halaman"); 
    if (status === "DIBATALKAN") { 
      for (const { produkId, jumlah } of pesanan.item) { 
        await tx.produk.update({ where: { id: produkId }, data: { stok: { increment: jumlah } } }); 
      } 
    } 
    return tx.pesanan.findUnique({ where: { id: pesanan.id }, include: { user: true, item: { include: 
{ produk: true } } } }); 
  }); 
} 
