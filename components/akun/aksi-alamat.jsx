"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { kirimJson } from "@/lib/kirim";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Pemberitahuan } from "@/components/ui/pemberitahuan";
// Tombol jadikan utama dan hapus untuk satu alamat.
export function AksiAlamat({ id, label, utama }) {
  const router = useRouter();
  const [hapus, setHapus] = useState(false);
  const [error, setError] = useState("");
  async function kirim(method, body) {
    const hasil = await kirimJson(`/api/alamat/${id}`, method, body);
    setError(hasil.error ?? "");
    if (!hasil.error) {
      setHapus(false);
      router.refresh();
    }
  }
  return (
    <div className="flex flex-wrap gap-2">
      {!utama && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => kirim("PATCH", { utama: true })}
        >
          Jadikan utama
        </Button>
      )}
      <Button variant="outline" size="sm" onClick={() => setHapus(true)}>
        Hapus
      </Button>
      <Modal
        judul={`Hapus alamat ${label}?`}
        buka={hapus}
        onTutup={() => setHapus(false)}
      >
        <p className="mb-4 text-sm">Pesanan lama tidak berubah.</p>
        <div className="flex gap-2">
          <Button variant="destructive" onClick={() => kirim("DELETE")}>
            Hapus alamat
          </Button>
          <Button variant="outline" onClick={() => setHapus(false)}>
            Batal
          </Button>
        </div>
      </Modal>
      <Pemberitahuan error={error} />
    </div>
  );
}
