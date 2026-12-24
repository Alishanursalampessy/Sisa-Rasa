"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { kirimJson } from "@/lib/kirim";
import { Button, kelasTombol } from "@/components/ui/button";
import { Pemberitahuan } from "@/components/ui/pemberitahuan";
function Pilihan({ label, daftar, ...props }) {
  return (
    <label className="flex flex-col gap-1.5">
      {label}
      <select
        required
        className="isian"
        disabled={daftar.length === 0}
        {...props}
      >
        <option value="">Pilih {label.toLowerCase()}</option>
        {daftar.map((d) => (
          <option key={d.id} value={d.id}>
            {d.nama}
          </option>
        ))}
      </select>
    </label>
  );
}
function Isian({ label, ...props }) {
  return (
    <label className="flex flex-col gap-1.5">
      {label}
      <input required className="isian" {...props} />
    </label>
  );
}
// Pilihan wilayah disimpan di alamat halaman, daftarnya dikirim dari server.
export function FormAlamat({
  provinsi,
  kota,
  daftarProvinsi,
  daftarKota,
  daftarKecamatan,
}) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [proses, setProses] = useState(false);
  const nama = (daftar, id) => daftar.find((d) => d.id === id)?.nama;
  const pindah = (query) =>
    router.replace(`/profil/alamat/baru?${new URLSearchParams(query)}`, {
      scroll: false,
    });
  async function simpan(event) {
    event.preventDefault();
    const { kecamatan, ...isi } = Object.fromEntries(
      new FormData(event.currentTarget),
    );
    setProses(true);
    const hasil = await kirimJson("/api/alamat", "POST", {
      ...isi,
      provinsi: nama(daftarProvinsi, provinsi),
      kota: nama(daftarKota, kota),
      kecamatan: nama(daftarKecamatan, kecamatan),
    });
    setProses(false);
    if (hasil.error) return setError(hasil.error);
    router.push("/profil/alamat");
    router.refresh();
  }
  return (
    <form onSubmit={simpan} className="flex flex-col gap-4 text-sm font-medium">
      <div className="grid gap-4 lg:grid-cols-3">
        <Isian
          label="Label alamat"
          name="label"
          maxLength={30}
          placeholder="Rumah"
        />
        <Isian
          label="Penerima"
          name="penerima"
          maxLength={60}
          autoComplete="name"
        />
        <Isian
          label="Nomor HP"
          name="noHp"
          type="tel"
          maxLength={20}
          autoComplete="tel"
          placeholder="0812 3456 7890"
        />
        <Pilihan
          label="Provinsi"
          daftar={daftarProvinsi}
          value={provinsi}
          onChange={(e) =>
            pindah({
              provinsi: e.target.value,
            })
          }
        />
        <Pilihan
          label="Kota / Kabupaten"
          daftar={daftarKota}
          value={kota}
          onChange={(e) =>
            pindah({
              provinsi,
              kota: e.target.value,
            })
          }
        />
        <Pilihan
          key={kota}
          label="Kecamatan"
          daftar={daftarKecamatan}
          name="kecamatan"
          defaultValue=""
        />
      </div>
      <Isian
        label="Detail alamat"
        name="detail"
        maxLength={200}
        placeholder="Jl. Cihapit No. 12"
      />
      <Pemberitahuan error={error} />
      <div className="flex gap-2">
        <Button type="submit" disabled={proses}>
          {proses ? "Menyimpan..." : "Simpan alamat"}
        </Button>
        <Link
          href="/profil/alamat"
          className={kelasTombol({ variant: "outline" })}
        >
          Batal
        </Link>
      </div>
    </form>
  );
}
