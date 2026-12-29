"use client";
import { useState } from "react";
import { kirimJson } from "@/lib/kirim";
import { KartuRoti } from "@/components/roti/kartu-roti";
import { Button } from "@/components/ui/button";
import { Pemberitahuan } from "@/components/ui/pemberitahuan";
// Gemini baru dipanggil saat tombol ditekan, bukan setiap kali beranda dibuka.
export function Rekomendasi() {
  const [hasil, setHasil] = useState({});
  const [proses, setProses] = useState(false);
  async function minta() {
    setProses(true);
    setHasil(await kirimJson("/api/rekomendasi", "POST"));
    setProses(false);
  }
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-heading text-3xl font-semibold">
            Rekomendasi roti
          </h2>
          <p className="text-sm text-muted-foreground">
            Dipilih AI berdasarkan pesananmu sebelumnya.
          </p>
        </div>
        <Button onClick={minta} disabled={proses}>
          {proses ? "Memilih roti..." : "Pilihkan roti untukku"}
        </Button>
      </div>
      <Pemberitahuan error={hasil.error} />
      {hasil.data && (
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {hasil.data.map(({ roti, alasan }) => (
            <li key={roti.id} className="flex flex-col gap-2">
              <KartuRoti roti={roti} />
              <p className="text-sm text-muted-foreground">{alasan}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
