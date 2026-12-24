import { prisma } from "@/lib/prisma"; 
import { wajibAdmin } from "@/lib/session"; 
import { KelolaKategori } from "@/components/dashboard/kelola-kategori"; 
 
export const metadata = { title: "Kategori" }; 
 
export default async function HalamanKategori() { 
  await wajibAdmin(); 
  const kategori = await prisma.kategori.findMany({ 
    orderBy: { id: "asc" }, 
    include: { _count: { select: { produk: true } } }, 
}); 
return <KelolaKategori kategori={kategori} />; 
}