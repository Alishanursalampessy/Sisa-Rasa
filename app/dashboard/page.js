import { wajibAdmin } from "@/lib/session"; 
import { JudulHalaman } from "@/components/dashboard/judul-halaman"; 
 
export default async function HalamanRingkasan() { 
  const user = await wajibAdmin(); 
  return <JudulHalaman bagian="Ringkasan" judul={`Halo, ${user.name}.`} keterangan="Pantau penjualan, 
promo, dan stok dalam satu tempat." />; 
} 