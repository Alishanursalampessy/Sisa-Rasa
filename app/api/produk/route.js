import { errorPrisma, slugify, validasi } from "@/lib/api"; 
import { prisma } from "@/lib/prisma"; 
import { tempelHarga } from "@/lib/promo"; 
import { ambilPromo } from "@/lib/promo-db"; 
import { getSession, requireAdmin } from "@/lib/session"; 
import { urlFoto } from "@/lib/storage"; 
import { skemaProduk } from "@/lib/validasi/produk"; 
 
const PER_HALAMAN = 12; 
 
// GET /api/produk?cari=&kategori=&promo=pagi&halaman=: publik hanya melihat roti TERBIT. 
export async function GET(request) { 
  const params = new URL(request.url).searchParams; 
  const cari = params.get("cari")?.trim(); 
  const kategori = params.get("kategori"); 
72 
  const halaman = Math.min(Math.max(1, parseInt(params.get("halaman")) || 1), 100_000); 
  const session = await getSession(); 
  const where = { 
    ...(session?.user.role !== "admin" && { status: "TERBIT" }), 
    ...(cari && { nama: { contains: cari, mode: "insensitive" } }), 
    ...(kategori && { kategori: { slug: kategori } }), 
    ...(params.get("promo") === "pagi" && { promo: { some: {} } }), 
  }; 
  const [promo, roti, total] = await Promise.all([ 
    ambilPromo(), 
    prisma.produk.findMany({ 
      where, 
      orderBy: { nama: "asc" }, 
      include: { kategori: true }, 
      take: PER_HALAMAN, 
      skip: (halaman - 1) * PER_HALAMAN, 
    }), 
    prisma.produk.count({ where }), 
  ]); 
  return Response.json({ 
    data: roti.map((r) => { 
      const rotiDenganHarga = tempelHarga(r, promo); 
      if (r.fotoPath) { 
        rotiDenganHarga.fotoUrl = urlFoto(r.fotoPath); 
      } 
      return rotiDenganHarga; 
    }), 
    total, 
    halaman, 
    jumlahHalaman: Math.max(1, Math.ceil(total / PER_HALAMAN)), 
  }); 
} 
 
// POST /api/produk: tambah roti (admin). 
export async function POST(request) { 
  const { error } = await requireAdmin(); 
  if (error) return error; 
  const hasil = await validasi(skemaProduk, request); 
  if (hasil.error) return hasil.error; 
  const data = { ...hasil.data, slug: slugify(hasil.data.nama) }; 
  if (data.fotoPath) data.fotoUrl = urlFoto(data.fotoPath); 
  try { 
    const roti = await prisma.produk.create({ 
      data, 
    }); 
    return Response.json({ data: tempelHarga(roti, await ambilPromo()) }, { status: 201 }); 
  } catch (e) { 
    return errorPrisma(e); 
  } 
}