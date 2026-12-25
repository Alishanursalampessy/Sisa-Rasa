import Link from "next/link";
import { kelasTombol } from "@/components/ui/button";
// Isi halaman 404, dipakai tiga file not-found.js.
export function TidakDitemukan() {
return (
 <main className="wadah flex-1 py-8">
 <div className="kartu flex flex-col items-start gap-4 p-8">
 <p className="label-kecil">404 / Belum ketemu</p>
 <h1 className="font-heading text-4xl font-semibold">Halaman ini tidak ditemukan.</h1>
 <p className="text-muted-foreground">Tautan mungkin berubah, atau roti yang kamu cari sudah
tidak tersedia.</p>
 <Link href="/menu" className={kelasTombol()}>
 Kembali ke menu →
 </Link>
 </div>
 </main>
 );
}
