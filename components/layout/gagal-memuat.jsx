"use client";
import { Button } from "@/components/ui/button";
// Isi semua file error.js di halaman toko.
export function GagalMemuat({ retry }) {
 return (
 <main className="wadah flex flex-1 flex-col items-start gap-4 py-8">
 <h1 className="font-heading text-3xl font-semibold">Data gagal dimuat</h1>
 <p role="alert">Coba lagi sebentar. Jika tetap gagal, periksa koneksi internetmu.</p>
 <Button onClick={() => retry()}>Coba lagi</Button>
 </main>
 );
}
