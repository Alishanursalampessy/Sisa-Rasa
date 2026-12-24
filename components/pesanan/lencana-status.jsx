import { LABEL } from "@/lib/status"; 
 
export function LencanaStatus({ status }) { 
  const warna = 
    status === "SELESAI" || status === "SIAP_DIAMBIL" 
      ? "bg-sukses-latar text-sukses" 
      : status === "DIBATALKAN" 
        ? "bg-destructive/10 text-destructive" 
        : "bg-secondary text-promo-teks"; 
  return <span className={`rounded-lg px-2 py-1 text-xs font-semibold whitespace-nowrap 
${warna}`}>{LABEL[status]}</span>; 
}