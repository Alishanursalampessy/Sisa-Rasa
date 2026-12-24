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

    try {
      const respon = await kirimJson("/api/keranjang/tambah", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ produkId, jumlah: 1 }),
      });

      setHasil({
        jenis: "sukses",
        pesan: respon?.pesan || "Produk berhasil ditambahkan ke keranjang",
      });
    } catch (error) {
      setHasil({
        jenis: "gagal",
        pesan:
          error?.pesan ||
          error?.message ||
          "Produk gagal ditambahkan ke keranjang",
      });
    } finally {
      setProses(false);
    }
  }

  return (
    <div>
      {hasil && <Pemberitahuan jenis={hasil.jenis} pesan={hasil.pesan} />}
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
