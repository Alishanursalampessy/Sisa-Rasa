"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { kirimJson } from "@/lib/kirim";
import { Button } from "@/components/ui/button";
import { Pemberitahuan } from "@/components/ui/pemberitahuan";

export function FormPromo({ promo, roti }) {
  const router = useRouter();
  const [hasil, setHasil] = useState({});
  const [pilihan, setPilihan] = useState(promo.produk.map((p) => p.produkId));
  const [proses, setProses] = useState(false);

  const centang = (id) =>
    setPilihan((pilihanSaatIni) =>
      pilihanSaatIni.includes(id)
        ? pilihanSaatIni.filter((pilihanId) => pilihanId !== id)
        : [...pilihanSaatIni, id],
    );

  async function simpan(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setProses(true);

    const { error } = await kirimJson(`/api/promo/${promo.id}`, "PATCH", {
      nama: data.get("nama"),
      persenDiskon: Number(data.get("persenDiskon")),
      jamMulai: data.get("jamMulai"),
      jamSelesai: data.get("jamSelesai"),
      aktif: data.has("aktif"),
      produkIds: pilihan,
    });

    setProses(false);
    setHasil(error ? { error } : { sukses: "Pengaturan promo disimpan" });
    if (!error) router.refresh();
  }

  return (
    <form
      onSubmit={simpan}
      className="grid gap-5 text-sm font-medium lg:grid-cols-[3fr_2fr]"
    >
      <section className="kartu flex h-fit flex-col gap-4">
        <h2 className="font-heading text-xl font-semibold">Pengaturan promo</h2>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="aktif"
            defaultChecked={promo.aktif}
            className="size-4 accent-primary"
          />
          Promo aktif
        </label>

        <label className="flex flex-col gap-1.5">
          Nama promo
          <input
            name="nama"
            defaultValue={promo.nama}
            required
            maxLength={60}
            className="isian"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          Potongan harga (persen)
          <input
            name="persenDiskon"
            type="number"
            min={1}
            max={90}
            defaultValue={promo.persenDiskon}
            required
            className="isian"
          />
        </label>

        <div className="grid grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5">
            Jam mulai
            <input
              name="jamMulai"
              type="time"
              defaultValue={promo.jamMulai}
              required
              className="isian"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            Jam selesai
            <input
              name="jamSelesai"
              type="time"
              defaultValue={promo.jamSelesai}
              required
              className="isian"
            />
          </label>
        </div>

        <p className="rounded-xl bg-secondary p-3 font-normal">
          <span className="font-semibold text-promo-teks">Jadwal dalam WIB.</span>{" "}
          Harga promo berlaku mulai jam mulai sampai sebelum jam selesai.
        </p>

        <Pemberitahuan {...hasil} />

        <Button type="submit" disabled={proses} className="w-fit">
          {proses ? "Menyimpan..." : "Simpan pengaturan"}
        </Button>
      </section>

      <fieldset className="kartu h-fit">
        <legend className="sr-only">Roti yang ikut promo</legend>
        <h2 className="mb-3 font-heading text-xl font-semibold">
          Roti yang ikut promo
        </h2>

        <div className="flex max-h-96 flex-col gap-1.5 overflow-y-auto">
          {roti.map((r) => (
            <label
              key={r.id}
              className="flex items-center gap-3 rounded-lg px-3 py-2 has-checked:bg-secondary"
            >
              <input
                type="checkbox"
                checked={pilihan.includes(r.id)}
                onChange={() => centang(r.id)}
                className="size-4 accent-primary"
              />
              {r.nama}
            </label>
          ))}
        </div>

        <p className="mt-3">{pilihan.length} roti dipilih</p>
      </fieldset>
    </form>
  );
} 
