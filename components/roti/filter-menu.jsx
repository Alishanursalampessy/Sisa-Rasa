"use client";
import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
// Pencarian live dan pilihan kategori. Setiap alamat berubah, halaman server membaca ulang data.
export function FilterMenu({ kategori }) {
 const router = useRouter();
 const pathname = usePathname();
 const params = useSearchParams();
 const cariAktif = params.get("cari") ?? "";
 const [cari, setCari] = useState(cariAktif);
 const kategoriAktif = params.get("kategori") ?? "";
 const promoAktif = params.get("promo") === "pagi";
 // Ganti sebagian isi alamat. Nilai kosong menghapus kuncinya.
 function ubah(isi) {
 const baru = new URLSearchParams(params);
 for (const [kunci, nilai] of Object.entries(isi)) {
 if (nilai) baru.set(kunci, nilai);
 else baru.delete(kunci);
 }
 router.replace(`${pathname}?${baru}`, { scroll: false });
 }
 useEffect(() => {
 if (cari === cariAktif) return;
 const tunggu = setTimeout(() => ubah({ cari }), 300);
 return () => clearTimeout(tunggu);
 });
 const pilihan = [
 { label: "Semua", aktif: !kategoriAktif && !promoAktif, isi: { kategori: "", promo: "" } },
 { label: "Promo pagi", aktif: promoAktif, isi: { kategori: "", promo: "pagi" } },
 ...kategori.map((k) => ({ label: k.nama, aktif: kategoriAktif === k.slug, isi: { kategori:
k.slug, promo: "" } })),
 ];
 return (
 <div className="flex flex-col gap-3">
 <input
 type="search"
 value={cari}
 onChange={(e) => setCari(e.target.value)}
 placeholder="Cari nama roti..."
 aria-label="Cari nama roti"
 className="isian"
 />
 <div role="group" aria-label="Kategori" className="flex flex-wrap gap-2">
 {pilihan.map((p) => (
 <button
 key={p.label}
 type="button"
 aria-pressed={p.aktif}
 onClick={() => ubah(p.isi)}
 className={cn("rounded-xl px-3.5 py-2 text-sm font-medium", p.aktif ? "bg-butter fontsemibold" : "bg-secondary hover:bg-border")}
 >
 {p.label}
 </button>
 ))}
 </div>
 </div>
 );
}
