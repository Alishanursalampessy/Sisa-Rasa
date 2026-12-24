import { prisma } from "@/lib/prisma"; 
import { ambilPromo } from "@/lib/promo-db"; 
import { wajibAdmin } from "@/lib/session"; 
import { FormPromo } from "@/components/dashboard/form-promo"; 
import { JudulHalaman } from "@/components/dashboard/judul-halaman"; 
 
export const metadata = { title: "Promo Roti Pagi" }; 
 
export default async function HalamanPromo() { 
  await wajibAdmin(); 
  const [promo, roti] = await Promise.all([ambilPromo(), prisma.produk.findMany({ orderBy: { nama: 
"asc" }, select: { id: true, nama: true } })]); 
  return ( 
    <> 
      <JudulHalaman bagian="Promo" judul="Promo Roti Pagi" keterangan="Atur potongan harian untuk 
roti terpilih dalam zona waktu Asia/Jakarta." /> 
      {promo ? <FormPromo promo={promo} roti={roti} /> : <p className="kartu">Belum ada promo. 
Jalankan npm run db:seed.</p>} 
    </> 
  ); 
} 