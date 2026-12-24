import Link from "next/link"; 
 
// Keterangan jumlah data dan tautan pindah halaman di bawah tabel. 
// query berisi filter yang sedang aktif, supaya tidak hilang saat pindah halaman. 
export function HalamanTabel({ halaman, jumlahHalaman, total, satuan, query }) { 
  const alamat = (h) => `?${new URLSearchParams({ ...query, halaman: h })}`; 
  return ( 
    <div className="flex flex-wrap items-center justify-between gap-3 text-sm"> 
      <p className="text-muted-foreground"> 
        {total} {satuan} 
      </p> 
      <nav aria-label="Halaman" className="flex items-center gap-4"> 
        {halaman > 1 && <Link href={alamat(halaman - 1)} className="font-semibold hover:underline">← 
Sebelumnya</Link>} 
        <span> 
          Halaman {halaman} dari {jumlahHalaman} 
        </span> 
        {halaman < jumlahHalaman && <Link href={alamat(halaman + 1)} className="font-semibold 
hover:underline">Berikutnya →</Link>} 
      </nav> 
    </div> 
  ); 
} 