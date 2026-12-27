"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button, kelasTombol } from "@/components/ui/button";
import { Pemberitahuan } from "@/components/ui/pemberitahuan";
import { kirimJson } from "@/lib/kirim";

// Kirim foto ke /api/upload. Hasilnya { data: { fotoPath } } atau { error }.
async function unggah(foto) {
  const body = new FormData();
  body.set("foto", foto);
  const res = await fetch("/api/upload", { method: "POST", body }).catch(() => null);
  return (await res?.json().catch(() => null)) ?? { error: "Foto gagal dikirim, coba lagi" };
}

export function FormRoti({ roti, kategori }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [proses, setProses] = useState(false);

  async function simpan(event) {
    event.preventDefault();

    const { foto, ...isi } = Object.fromEntries(new FormData(event.currentTarget));
    setProses(true);

    if (foto.size > 0) {
      const kiriman = await unggah(foto);
      if (kiriman.error) {
        setProses(false);
        return setError(kiriman.error);
      }
      isi.fotoPath = kiriman.data.fotoPath;
    }

    const hasil = await kirimJson(
      roti ? `/api/produk/${roti.id}` : "/api/produk",
      roti ? "PATCH" : "POST",
      {
        ...isi,
        harga: Number(isi.harga),
        stok: Number(isi.stok),
        kategoriId: Number(isi.kategoriId),
      },
    );

    setProses(false);

    if (hasil.error) {
      setError(hasil.error);
      return;
    }

    router.push(
      `/dashboard/produk?pesan=${encodeURIComponent(
        `${hasil.data.nama} berhasil disimpan`,
      )}`,
    );
    router.refresh();
  }

  return (
    <form onSubmit={simpan} className="grid gap-5 lg:grid-cols-[2fr_1fr]">
      <section className="kartu flex flex-col gap-4 text-sm font-medium">
        <h2 className="font-heading text-xl font-semibold">Informasi roti</h2>

        <label className="flex flex-col gap-1.5">
          Nama roti
          <input
            name="nama"
            defaultValue={roti?.nama}
            required
            maxLength={80}
            className="isian"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          Kategori
          <select
            name="kategoriId"
            defaultValue={roti?.kategoriId ?? ""}
            required
            className="isian"
          >
            <option value="" disabled>
              Pilih kategori
            </option>
            {kategori.map((k) => (
              <option key={k.id} value={k.id}>
                {k.nama}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5">
          Deskripsi
          <textarea
            name="deskripsi"
            defaultValue={roti?.deskripsi}
            required
            maxLength={500}
            rows={3}
            className="isian"
          />
        </label>

        <div className="grid grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5">
            Harga normal (rupiah)
            <input
              name="harga"
              type="number"
              min={1}
              defaultValue={roti?.harga}
              required
              className="isian"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            Stok
            <input
              name="stok"
              type="number"
              min={0}
              defaultValue={roti?.stok ?? 0}
              required
              className="isian"
            />
          </label>
        </div>

        <label className="flex flex-col gap-1.5">
          Publikasi
          <select
            name="status"
            defaultValue={roti?.status ?? "DRAFT"}
            className="isian"
          >
            <option value="DRAFT">Draft</option>
            <option value="TERBIT">Terbit</option>
          </select>
        </label>

        <Pemberitahuan error={error} />

        <div className="flex gap-2">
          <Button type="submit" disabled={proses}>
            {proses ? "Menyimpan..." : "Simpan roti"}
          </Button>
          <Link
            href="/dashboard/produk"
            className={kelasTombol({ variant: "outline" })}
          >
            Batal
          </Link>
        </div>
      </section>

      <section className="kartu flex h-fit flex-col gap-3 text-sm font-medium">
        <h2 className="font-heading text-xl font-semibold">Foto roti</h2>
        {roti?.fotoUrl && (
          <div className="relative aspect-[3/2] overflow-hidden rounded-xl">
            <Image
              src={roti.fotoUrl}
              alt={`Foto ${roti.nama} saat ini`}
              fill
              sizes="360px"
              className="object-cover"
            />
          </div>
        )}
        <label className="flex flex-col gap-1.5">
          {roti?.fotoUrl ? "Ganti foto" : "Pilih foto"}
          <input
            name="foto"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="isian"
          />
        </label>
        <p className="text-xs text-muted-foreground">
          JPG, PNG, atau WebP, maksimal 2 MB.
        </p>
      </section>
    </form>
  );
}