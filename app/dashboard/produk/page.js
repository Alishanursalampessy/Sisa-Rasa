import Form from "next/form";
import Image from "next/image";
import Link from "next/link";

import { HalamanTabel } from "@/components/dashboard/halaman-tabel";
import { HapusRoti } from "@/components/dashboard/hapus-roti";
import { JudulHalaman } from "@/components/dashboard/judul-halaman";
import { Button, kelasTombol } from "@/components/ui/button";
import { Pemberitahuan } from "@/components/ui/pemberitahuan";
import { formatRupiah } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { wajibAdmin } from "@/lib/session";

export const metadata = { title: "Kelola roti" };

const PER_HALAMAN = 10;

export default async function HalamanProduk({ searchParams }) {
  await wajibAdmin();

  const {
    cari = "",
    kategori = "",
    status = "",
    halaman = "1",
    pesan,
  } = await searchParams;

  const nomor = Math.min(Math.max(1, parseInt(halaman) || 1), 100_000);
  const where = {
    ...(cari && { nama: { contains: String(cari), mode: "insensitive" } }),
    ...(kategori && { kategori: { slug: String(kategori) } }),
    ...(["DRAFT", "TERBIT"].includes(status) && { status }),
  };

  const [daftarKategori, roti, total] = await Promise.all([
    prisma.kategori.findMany({ orderBy: { id: "asc" } }),
    prisma.produk.findMany({
      where,
      orderBy: { updatedAt: "desc" },
      include: { kategori: true },
      take: PER_HALAMAN,
      skip: (nomor - 1) * PER_HALAMAN,
    }),
    prisma.produk.count({ where }),
  ]);

  return (
    <>
      <JudulHalaman
        bagian="Katalog"
        judul="Kelola roti"
        keterangan="Kelola katalog, stok, dan foto yang tampil di etalase."
      >
        <Link href="/dashboard/produk/baru" className={kelasTombol()}>
          + Tambah roti
        </Link>
      </JudulHalaman>

      <Pemberitahuan sukses={pesan} />

      <div className="kartu flex flex-col gap-4">
        <Form
          action="/dashboard/produk"
          className="flex flex-wrap items-end gap-3 text-sm font-medium"
        >
          <label className="flex flex-1 flex-col gap-1.5">
            Cari roti
            <input
              type="search"
              name="cari"
              defaultValue={cari}
              placeholder="Contoh: croissant"
              className="isian min-w-40"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            Kategori
            <select name="kategori" defaultValue={kategori} className="isian">
              <option value="">Semua kategori</option>
              {daftarKategori.map((k) => (
                <option key={k.id} value={k.slug}>
                  {k.nama}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            Status
            <select name="status" defaultValue={status} className="isian">
              <option value="">Semua status</option>
              <option value="TERBIT">Terbit</option>
              <option value="DRAFT">Draft</option>
            </select>
          </label>

          <Button type="submit" variant="outline">
            Cari
          </Button>
        </Form>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[46rem] text-left text-sm">
            <thead className="bg-secondary text-xs uppercase">
              <tr>
                <th className="rounded-l-lg p-3">Foto</th>
                <th className="p-3">Nama roti</th>
                <th className="p-3">Kategori</th>
                <th className="p-3">Harga</th>
                <th className="p-3">Stok</th>
                <th className="p-3">Status</th>
                <th className="rounded-r-lg p-3">Tindakan</th>
              </tr>
            </thead>
            <tbody>
              {roti.map((r) => (
                <tr key={r.id} className="border-b border-border last:border-0">
                  <td className="p-3">
                    <div className="relative grid size-11 place-items-center overflow-hidden rounded-lg bg-secondary">
                      {r.fotoUrl ? (
                        <Image
                          src={r.fotoUrl}
                          alt=""
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      ) : (
                        "—"
                      )}
                    </div>
                  </td>
                  <td className="p-3 font-medium">{r.nama}</td>
                  <td className="p-3">{r.kategori.nama}</td>
                  <td className="p-3">{formatRupiah(r.harga)}</td>
                  <td className="p-3">{r.stok}</td>
                  <td className="p-3">
                    <span
                      className={`rounded-lg px-2 py-1 text-xs font-semibold ${
                        r.status === "TERBIT"
                          ? "bg-sukses-latar text-sukses"
                          : "bg-secondary text-promo-teks"
                      }`}
                    >
                      {r.status === "TERBIT" ? "Terbit" : "Draft"}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="flex gap-2">
                      <Link
                        href={`/dashboard/produk/${r.id}`}
                        className={kelasTombol({ variant: "outline", size: "sm" })}
                      >
                        Edit
                      </Link>
                      <HapusRoti id={r.id} nama={r.nama} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {roti.length === 0 && (
            <p className="p-4 text-center text-muted-foreground">
              Tidak ada roti yang cocok.
            </p>
          )}
        </div>

        <HalamanTabel
          halaman={nomor}
          jumlahHalaman={Math.max(1, Math.ceil(total / PER_HALAMAN))}
          total={total}
          satuan="roti"
          query={{ cari, kategori, status }}
        />
      </div>
    </>
  );
}