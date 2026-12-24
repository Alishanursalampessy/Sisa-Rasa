import Link from "next/link"; 
import { notFound } from "next/navigation"; 
import { parseId } from "@/lib/api"; 
import { formatRupiah, formatWaktu } from "@/lib/format"; 
import { prisma } from "@/lib/prisma"; 
import { wajibAdmin } from "@/lib/session"; 
import { bolehBatal, LABEL, LABEL_METODE, statusBerikutnya } from "@/lib/status"; 
import { JudulHalaman } from "@/components/dashboard/judul-halaman"; 
import { LangkahStatus } from "@/components/pesanan/langkah-status"; 
import { LencanaStatus } from "@/components/pesanan/lencana-status"; 
import { TombolStatus } from "@/components/pesanan/tombol-status"; 
import { kelasTombol } from "@/components/ui/button"; 
 
export const metadata = { title: "Detail pesanan" }; 
 
export default async function HalamanDetailPesanan({ params }) { 
  await wajibAdmin(); 
  const id = parseId((await params).id); 
  const pesanan = 
    id && (await prisma.pesanan.findUnique({ where: { id }, include: { user: { select: { name: true } 
}, item: { include: { produk: true } } } })); 
  if (!pesanan) notFound(); 
  const berikutnya = statusBerikutnya(pesanan); 
  const baris = [ 
    ["Metode", LABEL_METODE[pesanan.metode]], 
    ["Alamat", pesanan.alamatKirim], 
    ["Catatan", pesanan.catatan], 
    ["Subtotal", formatRupiah(pesanan.subtotal)], 
    ["Diskon Promo Roti Pagi", pesanan.totalDiskon > 0 && `−${formatRupiah(pesanan.totalDiskon)}`], 
    ["Ongkir", pesanan.ongkir > 0 && formatRupiah(pesanan.ongkir)], 
    ["Total pesanan", formatRupiah(pesanan.total)], 
  ].filter(([, nilai]) => nilai); 
 
  return ( 
    <> 
      <JudulHalaman bagian="Pesanan" judul={pesanan.kode} 
keterangan={`${formatWaktu(pesanan.createdAt)} · Pembeli: ${pesanan.user.name}`}> 
        <Link href="/dashboard/pesanan" className={kelasTombol({ variant: "outline" })}>← Semua 
pesanan</Link> 
      </JudulHalaman> 
      <div className="grid gap-4 xl:grid-cols-[2fr_1fr]"> 
        <section className="kartu flex flex-col gap-4 text-sm"> 
          <div className="flex items-center justify-between"> 
            <h2 className="font-heading text-xl font-semibold">Rincian pesanan</h2> 
            <LencanaStatus status={pesanan.status} /> 
          </div> 
          <ul className="flex flex-col gap-2"> 
            {pesanan.item.map((i) => ( 
              <li key={i.produkId} className="flex justify-between gap-3 rounded-lg bg-secondary p-3 
font-semibold"> 
                <span>{i.jumlah} × {i.produk.nama}</span> 
                <span>{formatRupiah(i.hargaSatuan * i.jumlah)}</span> 
111 
              </li> 
            ))} 
          </ul> 
          <dl className="flex flex-col gap-2"> 
            {baris.map(([label, nilai]) => ( 
              <div key={label} className="flex justify-between gap-6"> 
                <dt className="text-muted-foreground">{label}</dt> 
                <dd className="text-right font-semibold">{nilai}</dd> 
              </div> 
            ))} 
          </dl> 
        </section> 
        <section className="kartu flex h-fit flex-col gap-4"> 
          <h2 className="font-heading text-xl font-semibold">Lacak status</h2> 
          <LangkahStatus metode={pesanan.metode} status={pesanan.status} /> 
          {berikutnya && ( 
            <TombolStatus key={berikutnya} id={pesanan.id} status={berikutnya}> 
              Tandai {LABEL[berikutnya].toLowerCase()} 
            </TombolStatus> 
          )} 
          {bolehBatal(pesanan.status, true) && ( 
            <TombolStatus id={pesanan.id} status="DIBATALKAN" variant="outline" konfirmasi={`Batalkan 
${pesanan.kode}?`}> 
              Batalkan pesanan 
            </TombolStatus> 
          )} 
        </section> 
      </div> 
    </> 
  ); 
} 