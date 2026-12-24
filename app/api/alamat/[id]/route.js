import { gagal, parseId, validasi } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { skemaUbahAlamat } from "@/lib/validasi/alamat";
// Ambil alamat dan pastikan milik user yang login. Balasan error sudah siap dikirim.
async function alamatMilik(params) {
  const { user, error } = await requireUser();
  if (error) return { error };
  const id = parseId((await params).id);
  const alamat = id && (await prisma.alamat.findUnique({ where: { id } }));
  if (!alamat) return { error: gagal("Alamat tidak ditemukan", 404) };
  if (alamat.userId !== user.id)
    return { error: gagal("Ini bukan alamatmu", 403) };
  return { alamat };
}
// GET /api/alamat/[id]
export async function GET(request, { params }) {
  const { alamat, error } = await alamatMilik(params);
  return error ?? Response.json({ data: alamat });
}
// PATCH /api/alamat/[id]: ubah isi, atau jadikan utama dengan { "utama": true }.
export async function PATCH(request, { params }) {
  const { alamat, error } = await alamatMilik(params);
  if (error) return error;
  const hasil = await validasi(skemaUbahAlamat, request);
  if (hasil.error) return hasil.error;
  const [, data] = await prisma.$transaction([
    // Hanya boleh ada satu alamat utama.
    prisma.alamat.updateMany({
      where: { userId: alamat.userId, utama: true },
      data: { utama: hasil.data.utama ? false : undefined },
    }),
    prisma.alamat.update({ where: { id: alamat.id }, data: hasil.data }),
  ]);
  return Response.json({ data });
}
// DELETE /api/alamat/[id]: pesanan lama tidak berubah, karena alamatnya sudah disalin.
export async function DELETE(request, { params }) {
  const { alamat, error } = await alamatMilik(params);
  if (error) return error;
  await prisma.alamat.delete({ where: { id: alamat.id } });
  if (alamat.utama) {
    const lain = await prisma.alamat.findFirst({
      where: { userId: alamat.userId },
      orderBy: { id: "asc" },
    });
    if (lain)
      await prisma.alamat.update({
        where: { id: lain.id },
        data: { utama: true },
      });
  }
  return Response.json({ data: { id: alamat.id } });
}
