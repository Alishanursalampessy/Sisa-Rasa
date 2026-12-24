import { validasi } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { skemaAlamat } from "@/lib/validasi/alamat";
// GET /api/alamat: alamat milik user yang login, alamat utama lebih dulu.
export async function GET() {
  const { user, error } = await requireUser();
  if (error) return error;
  const data = await prisma.alamat.findMany({
    where: { userId: user.id },
    orderBy: [{ utama: "desc" }, { id: "asc" }],
  });
  return Response.json({ data });
}
// POST /api/alamat: tambah alamat. Alamat pertama otomatis menjadi utama.
export async function POST(request) {
  const { user, error } = await requireUser();
  if (error) return error;
  const hasil = await validasi(skemaAlamat, request);
  if (hasil.error) return hasil.error;
  const jumlah = await prisma.alamat.count({ where: { userId: user.id } });
  const data = await prisma.alamat.create({
    data: { ...hasil.data, userId: user.id, utama: jumlah === 0 },
  });
  return Response.json({ data }, { status: 201 });
}
