import { notFound } from "next/navigation"; 
import { parseId } from "@/lib/api"; 
import { prisma } from "@/lib/prisma"; 
import { wajibAdmin } from "@/lib/session"; 
import { FormRoti } from "@/components/dashboard/form-roti"; 
import { JudulHalaman } from "@/components/dashboard/judul-halaman"; 
 
export const metadata = { title: "Edit roti" }; 
 
export default async function HalamanEditRoti({ params }) { 
  await wajibAdmin(); 
  const id = parseId((await params).id); 
  const [roti, kategori] = await Promise.all([ 
    id ? prisma.produk.findUnique({ where: { id } }) : null, 
    prisma.kategori.findMany({ orderBy: { id: "asc" } }), 
  ]); 
  if (!roti) notFound(); 
  return ( 
    <> 
      <JudulHalaman bagian="Katalog" judul="Edit roti" keterangan={`Perbarui informasi dan stok 
${roti.nama}.`} /> 
      <FormRoti roti={roti} kategori={kategori} /> 
    </> 
  ); 
} 