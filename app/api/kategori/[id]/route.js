import { errorPrisma, gagal, parseId, slugify, validasi } from "@/lib/api"; 
import { prisma } from "@/lib/prisma"; 
import { requireAdmin } from "@/lib/session"; 
import { skemaKategori } from "@/lib/validasi/kategori"; 
 
// GET /api/kategori/[id]: satu kategori (publik). 
export async function GET(request, { params }) { 
  const id = parseId((await params).id); 
  const data = id && (await prisma.kategori.findUnique({ where: { id } })); 
  return data ? Response.json({ data }) : gagal("Data tidak ditemukan", 404); 
} 
 
// PATCH /api/kategori/[id]: ubah nama kategori (admin). 
export async function PATCH(request, { params }) { 
  const { error } = await requireAdmin(); 
  if (error) return error; 
  const id = parseId((await params).id); 
  if (!id) return gagal("Data tidak ditemukan", 404); 
  const hasil = await validasi(skemaKategori, request); 
  if (hasil.error) return hasil.error; 
  const { nama } = hasil.data; 
  try { 
    const data = await prisma.kategori.update({ where: { id }, data: { nama, slug: slugify(nama) } 
}); 
    return Response.json({ data }); 
  } catch (e) { 
    return errorPrisma(e); 
  } 
} 
 
// DELETE /api/kategori/[id]: hapus kategori (admin). Ditolak jika masih dipakai roti. 
export async function DELETE(request, { params }) { 
  const { error } = await requireAdmin(); 
  if (error) return error; 
  const id = parseId((await params).id); 
  if (!id) return gagal("Data tidak ditemukan", 404); 
  try { 
    return Response.json({ data: await prisma.kategori.delete({ where: { id } }) }); 
  } catch (e) { 
    if (e.code === "P2003") return gagal("Kategori masih dipakai roti, pindahkan rotinya dulu"); 
    return errorPrisma(e); 
  } 
} 