import { errorPrisma, slugify, validasi } from "@/lib/api"; 
import { prisma } from "@/lib/prisma"; 
import { requireAdmin } from "@/lib/session"; 
import { skemaKategori } from "@/lib/validasi/kategori"; 
 
// GET /api/kategori: semua kategori beserta jumlah rotinya (publik). 
export async function GET() { 
  const data = await prisma.kategori.findMany({ 
    orderBy: { id: "asc" }, 
    include: { _count: { select: { produk: true } } }, 
  }); 
  return Response.json({ data }); 
} 
 
// POST /api/kategori: tambah kategori (admin). 
export async function POST(request) { 
  const { error } = await requireAdmin(); 
  if (error) return error; 
  const hasil = await validasi(skemaKategori, request); 
  if (hasil.error) return hasil.error; 
  const { nama } = hasil.data; 
  try { 
    const data = await prisma.kategori.create({ data: { nama, slug: slugify(nama) } }); 
    return Response.json({ data }, { status: 201 }); 
  } catch (e) { 
    return errorPrisma(e); 
  } 
} 