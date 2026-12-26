import { after } from "next/server"; 
import { gagal, validasi } from "@/lib/api"; 
import { emailPesananBaru } from "@/lib/email"; 
import { buatPesanan, PesananGagal } from "@/lib/pesanan"; 
import { prisma } from "@/lib/prisma"; 
import { requireUser } from "@/lib/session"; 
import { skemaPesanan } from "@/lib/validasi/pesanan"; 
 
// GET /api/pesanan: pembeli melihat miliknya, admin melihat 100 pesanan terbaru. 
export async function GET() { 
  const { user, error } = await requireUser(); 
  if (error) return error; 
  const data = await prisma.pesanan.findMany({ 
    where: user.role === "admin" ? {} : { userId: user.id }, 
    orderBy: { id: "desc" }, 
    take: 100, 
    include: { item: { include: { produk: { select: { nama: true } } } } }, 
  }); 
  return Response.json({ data }); 
} 
 
// POST /api/pesanan: checkout isi keranjang. 
export async function POST(request) { 
  const { user, error } = await requireUser(); 
  if (error) return error; 
  const hasil = await validasi(skemaPesanan, request); 
  if (hasil.error) return hasil.error; 
  try { 
    const pesanan = await buatPesanan(user.id, hasil.data); 
    after(() => emailPesananBaru(user, pesanan)); 
    return Response.json({ data: pesanan }, { status: 201 }); 
  } catch (e) { 
    if (e instanceof PesananGagal) return gagal(e.message); 
    throw e; 
  } 
}