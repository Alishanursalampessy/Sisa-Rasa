import { gagal, parseId, validasi } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { skemaJumlah } from "@/lib/validasi/keranjang";

// PATCH /api/keranjang/[produkId]: ubah jumlah satu roti.
export async function PATCH(request, { params }) {
  const { user, error } = await requireUser();
  if (error) return error;

  const produkId = parseId((await params).produkId);
  const item =
    produkId &&
    (await prisma.itemKeranjang.findUnique({
      where: { userId_produkId: { userId: user.id, produkId } },
      include: { produk: true },
    }));

  if (!item) return gagal("Roti tidak ada di keranjang", 404);

  const hasil = await validasi(skemaJumlah, request);
  if (hasil.error) return hasil.error;

  if (hasil.data.jumlah > item.produk.stok) {
    return gagal(`Stok ${item.produk.nama} tinggal ${item.produk.stok}`);
  }

  const data = await prisma.itemKeranjang.update({
    where: { userId_produkId: { userId: user.id, produkId } },
    data: { jumlah: hasil.data.jumlah },
  });

  return Response.json({ data });
}

// DELETE /api/keranjang/[produkId]: keluarkan satu roti.
export async function DELETE(request, { params }) {
  const { user, error } = await requireUser();
  if (error) return error;

  const produkId = parseId((await params).produkId);
  const { count } = produkId
    ? await prisma.itemKeranjang.deleteMany({
        where: { userId: user.id, produkId },
      })
    : { count: 0 };

  if (count === 0) return gagal("Roti tidak ada di keranjang", 404);

  return Response.json({ data: { produkId } });
}
