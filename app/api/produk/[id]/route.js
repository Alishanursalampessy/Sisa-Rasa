import { errorPrisma, gagal, parseId, slugify, validasi } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import { tempelHarga } from "@/lib/promo";
import { ambilPromo } from "@/lib/promo-db";
import { getSession, requireAdmin } from "@/lib/session";
import { hapusFoto, urlFoto } from "@/lib/storage";
import { skemaUbahProduk } from "@/lib/validasi/produk";

// GET /api/produk/[id]: roti DRAFT hanya bisa dilihat admin.
export async function GET(request, { params }) {
  const id = parseId((await params).id);
  const roti = id && (await prisma.produk.findUnique({ where: { id }, include: { kategori: true } }));
  const admin = (await getSession())?.user.role === "admin";
  if (!roti || (roti.status !== "TERBIT" && !admin)) return gagal("Data tidak ditemukan", 404);
  return Response.json({ data: tempelHarga(roti, await ambilPromo()) });
}

// PATCH /api/produk/[id]: ubah sebagian kolom (admin).
export async function PATCH(request, { params }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const id = parseId((await params).id);
  if (!id) return gagal("Data tidak ditemukan", 404);
  const hasil = await validasi(skemaUbahProduk, request);
  if (hasil.error) return hasil.error;
  const data = { ...hasil.data };
  if (data.nama) data.slug = slugify(data.nama);
  if (data.fotoPath) data.fotoUrl = urlFoto(data.fotoPath);
  try {
    const lama = data.fotoPath && (await prisma.produk.findUnique({ where: { id }, select: { fotoPath: true } }));
    const roti = await prisma.produk.update({ where: { id }, data, include: { kategori: true } });
    if (lama && lama.fotoPath !== data.fotoPath) await hapusFoto(lama.fotoPath);
    return Response.json({ data: tempelHarga(roti, await ambilPromo()) });
  } catch (e) {
    return errorPrisma(e);
  }
}

// DELETE /api/produk/[id]: hapus roti (admin). Ditolak jika sudah pernah dipesan.
export async function DELETE(request, { params }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const id = parseId((await params).id);
  if (!id) return gagal("Data tidak ditemukan", 404);
  try {
    const roti = await prisma.produk.delete({ where: { id } });
    await hapusFoto(roti.fotoPath);
    return Response.json({ data: roti });
  } catch (e) {
    if (e.code === "P2003") return gagal("Roti sudah pernah dipesan. Ubah statusnya menjadi DRAFT supaya hilang dari etalase");
    return errorPrisma(e);
  }
}