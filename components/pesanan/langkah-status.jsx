import { ALUR, LABEL } from "@/lib/status"; 
 
const KETERANGAN = { 
  DIBUAT: "Pesanan tercatat", 
  DIPROSES: "Toko sedang menyiapkan roti", 
  DIKIRIM: "Kurir mengantar ke alamatmu", 
  SIAP_DIAMBIL: "Roti menunggumu di toko", 
  SELESAI: "Pesanan sudah diterima", 
}; 
 
// Daftar langkah pesanan. Langkah yang sudah dilewati bertanda ✓, yang sekarang ●. 
export function LangkahStatus({ metode, status }) { 
  if (status === "DIBATALKAN") return <p className="font-semibold text-destructive">Pesanan ini 
dibatalkan.</p>; 
  const sekarang = ALUR[metode].indexOf(status); 
  return ( 
    <ol className="flex flex-col gap-4 text-sm"> 
      {ALUR[metode].map((langkah, i) => ( 
        <li key={langkah} aria-current={i === sekarang ? "step" : undefined} className={i <= sekarang 
? "text-sukses" : "text-muted-foreground"}> 
          <p className="font-semibold"> 
            <span aria-hidden className="mr-2">{i < sekarang ? "✓" : i === sekarang ? "●" : 
"○"}</span> 
            {LABEL[langkah]} 
          </p> 
          <p className="ml-6 text-muted-foreground">{KETERANGAN[langkah]}</p> 
        </li> 
      ))} 
    </ol> 
  ); 
} 