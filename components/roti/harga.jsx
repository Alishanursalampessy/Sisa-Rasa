import { formatRupiah } from "@/lib/format";
// Harga promo tebal berwarna oranye dengan harga normal dicoret, atau harga biasa.
export function Harga({ roti, className = "text-base" }) {
 if (!roti.sedangPromo) return <p className={`font-semibold
${className}`}>{formatRupiah(roti.harga)}</p>;
 return (
 <p className={`font-semibold text-promo-teks ${className}`}>
 {formatRupiah(roti.hargaPromo)}{" "}
 <s className="ml-1 text-[0.7em] font-normal text-mutedforeground">{formatRupiah(roti.harga)}</s>
 </p>
 );
}
