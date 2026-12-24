"use client";
import { Button } from "@/components/ui/button";
// Tampil jika API wilayah tidak bisa dihubungi.
export default function GagalWilayah({ retry }) {
  return (
    <section className="kartu flex flex-col items-start gap-4">
      <p role="alert">Data wilayah gagal dimuat. Coba lagi sebentar.</p>
      <Button onClick={() => retry()}>Coba lagi</Button>
    </section>
  );
}
