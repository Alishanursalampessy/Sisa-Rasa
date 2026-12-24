import { cache } from "react"; 
import { connection } from "next/server"; 
import { prisma } from "@/lib/prisma"; 
 
// Promo Roti Pagi beserta daftar id roti yang ikut, atau null jika belum ada. 
// connection() memastikan harga tidak pernah membeku dari hasil build. 
export const ambilPromo = cache(async () => { 
  await connection(); 
  return prisma.promo.findFirst({ 
    orderBy: { id: "asc" }, 
    include: { produk: { select: { produkId: true } } }, 
  }); 
});