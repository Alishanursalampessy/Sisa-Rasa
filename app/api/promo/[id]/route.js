import { errorPrisma, gagal, parseId, validasi } from "@/lib/api"; 
import { prisma } from "@/lib/prisma"; 
import { requireAdmin } from "@/lib/session"; 
import { skemaPromo } from "@/lib/validasi/promo"; 
 
// PATCH /api/promo/[id]: ubah pengaturan promo (admin). 
export async function PATCH(request, { params }) { 
  const { error } = await requireAdmin(); 
  if (error) return error; 
  const id = parseId((await params).id); 
  const lama = id && (await prisma.promo.findUnique({ where: { id } })); 
  if (!lama) return gagal("Data tidak ditemukan", 404); 
  const hasil = await validasi(skemaPromo, request); 
  if (hasil.error) return hasil.error; 
  const { produkIds, ...data } = hasil.data; 
 
  // Bentuk JJ:MM bisa dibandingkan langsung sebagai teks. 
  if ((data.jamMulai ?? lama.jamMulai) >= (data.jamSelesai ?? lama.jamSelesai)) { 
    return gagal("Jam mulai harus sebelum jam selesai"); 
  } 
  if (produkIds) { 
    data.produk = { deleteMany: {}, create: [...new Set(produkIds)].map((produkId) => ({ produkId })) 
}; 
  } 
  try { 
    const promo = await prisma.promo.update({ where: { id }, data, include: { produk: { select: { 
produkId: true } } } }); 
    return Response.json({ data: promo }); 
  } catch (e) { 
    return errorPrisma(e); 
  } 
} 