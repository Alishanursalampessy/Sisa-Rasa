import { prisma } from "@/lib/prisma"; 
import { wajibAdmin } from "@/lib/session"; 
import { FormRoti } from "@/components/dashboard/form-roti"; 
import { JudulHalaman } from "@/components/dashboard/judul-halaman"; 
 
export const metadata = { title: "Tambah roti" }; 
 
export default async function HalamanTambahRoti() { 
  await wajibAdmin(); 
  const kategori = await prisma.kategori.findMany({ orderBy: { id: "asc" } }); 
  return ( 
    <> 
      <JudulHalaman bagian="Katalog" judul="Tambah roti" keterangan="Siapkan roti baru untuk etalase 
Sisarasa." /> 
      <FormRoti kategori={kategori} /> 
    </> 
  ); 
} 