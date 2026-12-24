import { gagal, validasi } from "@/lib/api";
import { ambilKeranjang } from "@/lib/keranjang";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { skemaTambah } from "@/lib/validasi/keranjang";

// GET /api/keranjang: isi keranjang user yang login beserta totalnya.
export async function GET() {
  const { user, error } = await requireUser();
  if (error) return error;

  return Response.json({ data: await ambilKeranjang(user.id) });
}

// POST /api/keranjang: tambah roti. Jika sudah ada, jumlahnya ditambah.
export async function POST(request) {
  const { user, error } = await requireUser();
  if (error) return error;

  const hasil = await validasi(skemaTambah, request);
  if (hasil.error) return hasil.error;

  const { produkId, jumlah } = hasil.data;
  const produk = await prisma.produk.findFirst({
    where: { id: produkId, status: "TERBIT" },
  });

  if (!produk) return gagal("Roti tidak ditemukan", 404);

  const kunci = { userId_produkId: { userId: user.id, produkId } };
  const lama = await prisma.itemKeranjang.findUnique({ where: kunci });

  if ((lama?.jumlah ?? 0) + jumlah > produk.stok) {
    return gagal(
      produk.stok === 0
        ? `${produk.nama} sedang habis`
        : `Stok ${produk.nama} tinggal ${produk.stok}`,
    );
  }

  const data = await prisma.itemKeranjang.upsert({
    where: kunci,
    update: { jumlah: { increment: jumlah } },
    create: { userId: user.id, produkId, jumlah },
  });

  return Response.json({ data }, { status: 201 });
}
