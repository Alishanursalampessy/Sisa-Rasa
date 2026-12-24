import Form from "next/form";
import Link from "next/link";
import { formatRupiah } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { wajibAdmin } from "@/lib/session";
import { LABEL, LABEL_METODE } from "@/lib/status";
import { HalamanTabel } from "@/components/dashboard/halaman-tabel";
import { JudulHalaman } from "@/components/dashboard/judul-halaman";
import { LencanaStatus } from "@/components/pesanan/lencana-status";
import { Button, kelasTombol } from "@/components/ui/button";

export const metadata = { title: "Pesanan" };

const PER_HALAMAN = 10;

function Saringan({ label, nama, nilai, semua, pilihan }) {
  return (
    <label className="flex flex-col gap-1.5">
      {label}
      <select name={nama} defaultValue={nilai} className="isian">
        <option value="">{semua}</option>
        {Object.entries(pilihan).map(([kunci, teks]) => (
          <option key={kunci} value={kunci}>
            {teks}
          </option>
        ))}
      </select>
    </label>
  );
}

export default async function HalamanKelolaPesanan({ searchParams }) {
  await wajibAdmin();
  const {
    cari = "",
    status = "",
    metode = "",
    halaman = "1",
  } = await searchParams;
  const nomor = Math.min(Math.max(1, parseInt(halaman) || 1), 100_000);
  const where = {
    ...(cari && { kode: { contains: String(cari), mode: "insensitive" } }),
    ...(Object.hasOwn(LABEL, status) && { status }),
    ...(Object.hasOwn(LABEL_METODE, metode) && { metode }),
  };
  const [pesanan, total] = await Promise.all([
    prisma.pesanan.findMany({
      where,
      orderBy: { id: "desc" },
      include: {
        user: { select: { name: true } },
        item: { include: { produk: { select: { nama: true } } } },
      },
      take: PER_HALAMAN,
      skip: (nomor - 1) * PER_HALAMAN,
    }),
    prisma.pesanan.count({ where }),
  ]);

  return (
    <>
      <JudulHalaman
        bagian="Pesanan"
        judul="Kelola pesanan"
        keterangan="Siapkan pesanan dan perbarui status pengambilan atau pengantaran."
      />
      <div className="kartu flex flex-col gap-4">
        <Form
          action="/dashboard/pesanan"
          className="flex flex-wrap items-end gap-3 text-sm font-medium"
        >
          <label className="flex flex-1 flex-col gap-1.5">
            Cari nomor pesanan
            <input
              type="search"
              name="cari"
              defaultValue={cari}
              placeholder="SRS-20261218"
              className="isian min-w-40"
            />
          </label>
          <Saringan
            label="Status"
            nama="status"
            nilai={status}
            semua="Semua status"
            pilihan={LABEL}
          />
          <Saringan
            label="Cara terima"
            nama="metode"
            nilai={metode}
            semua="Semua metode"
            pilihan={LABEL_METODE}
          />
          <Button type="submit" variant="outline">
            Cari
          </Button>
        </Form>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[52rem] text-left text-sm">
            <thead className="bg-secondary text-xs uppercase">
              <tr>
                <th className="rounded-l-lg p-3">Kode pesanan</th>
                <th className="p-3">Pembeli</th>
                <th className="p-3">Produk</th>
                <th className="p-3">Metode</th>
                <th className="p-3">Total</th>
                <th className="p-3">Status</th>
                <th className="rounded-r-lg p-3">Tindakan</th>
              </tr>
            </thead>
            <tbody>
              {pesanan.map((p) => (
                <tr key={p.id} className="border-b border-border last:border-0">
                  <td className="p-3 font-medium whitespace-nowrap">
                    {p.kode}
                  </td>
                  <td className="p-3">{p.user.name}</td>
                  <td className="p-3">
                    {p.item
                      .map((i) => `${i.produk.nama} × ${i.jumlah}`)
                      .join(", ")}
                  </td>
                  <td className="p-3">{LABEL_METODE[p.metode]}</td>
                  <td className="p-3">{formatRupiah(p.total)}</td>
                  <td className="p-3">
                    <LencanaStatus status={p.status} />
                  </td>
                  <td className="p-3">
                    <Link
                      href={`/dashboard/pesanan/${p.id}`}
                      className={kelasTombol({
                        variant: "outline",
                        size: "sm",
                      })}
                    >
                      Detail
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {pesanan.length === 0 && (
            <p className="p-4 text-center text-muted-foreground">
              Tidak ada pesanan yang cocok.
            </p>
          )}
        </div>
        <HalamanTabel
          halaman={nomor}
          jumlahHalaman={Math.max(1, Math.ceil(total / PER_HALAMAN))}
          total={total}
          satuan="pesanan"
          query={{ cari, status, metode }}
        />
      </div>
    </>
  );
}
