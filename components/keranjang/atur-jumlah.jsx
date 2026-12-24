"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { kirimJson } from "@/lib/kirim";
import { Button } from "@/components/ui/button";

// Tombol kurang, tambah, dan hapus untuk satu roti di keranjang.
export function AturJumlah({ produkId, nama, jumlah }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [proses, setProses] = useState(false);

  async function kirim(method, body) {
    setProses(true);
    const hasil = await kirimJson(`/api/keranjang/${produkId}`, method, body);
    setProses(false);
    setError(hasil.error ?? "");

    if (!hasil.error) router.refresh();
  }

  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <Button
        variant="outline"
        size="sm"
        disabled={proses || jumlah <= 1}
        aria-label={`Kurangi ${nama}`}
        onClick={() => kirim("PATCH", { jumlah: jumlah - 1 })}
      >
        -
      </Button>
      <span className="min-w-6 text-center font-semibold">{jumlah}</span>
      <Button
        variant="outline"
        size="sm"
        disabled={proses}
        aria-label={`Tambah ${nama}`}
        onClick={() => kirim("PATCH", { jumlah: jumlah + 1 })}
      >
        +
      </Button>
      <Button
        variant="outline"
        size="sm"
        disabled={proses}
        aria-label={`Hapus ${nama}`}
        onClick={() => kirim("DELETE")}
      >
        Hapus
      </Button>
      {error && (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
