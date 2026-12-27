"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { kirimJson } from "@/lib/kirim";
import { Button } from "@/components/ui/button";
import { Pemberitahuan } from "@/components/ui/pemberitahuan";

// Tombol di halaman detail roti. Tamu dibawa ke /login.
export function TombolTambah({ produkId, stok, sudahLogin }) {
  const router = useRouter();
  const [hasil, setHasil] = useState(null);
  const [proses, setProses] = useState(false);

  async function tambahKeKeranjang() {
    if (!sudahLogin) {
      router.push("/login");
      return;
    }

    if (stok <= 0 || proses) return;

    setProses(true);
    setHasil(null);

    const respon = await kirimJson("/api/keranjang", "POST", {
      produkId,
      jumlah: 1,
    });

    setProses(false);
    setHasil(respon);
    if (!respon.error) router.refresh();
  }

  return (
    <div>
      <Pemberitahuan
        error={hasil?.error}
        sukses={hasil?.data && "Roti masuk ke keranjang"}
      />
      <Button
        type="button"
        disabled={proses || stok <= 0}
        onClick={tambahKeKeranjang}
      >
        {proses
          ? "Menambahkan..."
          : stok <= 0
            ? "Stok habis"
            : "Tambah ke keranjang"}
      </Button>
    </div>
  );
}