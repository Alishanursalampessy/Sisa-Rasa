import Form from "next/form"; 
import { formatRupiah, formatTanggal } from "@/lib/format"; 
import { ambilLaporan, bacaPeriode } from "@/lib/laporan"; 
import { wajibAdmin } from "@/lib/session"; 
import { JudulHalaman } from "@/components/dashboard/judul-halaman"; 
import { Button, kelasTombol } from "@/components/ui/button"; 
import { Pemberitahuan } from "@/components/ui/pemberitahuan"; 
 
export const metadata = { title: "Laporan" }; 
 
export default async function HalamanLaporan({ searchParams }) { 
  await wajibAdmin(); 
  const query = await searchParams; 
  const periode = bacaPeriode(query); 
  const laporan = periode.error ? null : await ambilLaporan(periode); 
  const tertinggi = Math.max(1, ...(laporan?.perHari.map((h) => h.pendapatan) ?? [])); 
  const kartu = laporan && [ 
    ["Pendapatan", formatRupiah(laporan.pendapatan)], 
    ["Transaksi", laporan.transaksi], 
    ["Roti terjual", laporan.terjual], 
    ["Potongan promo", formatRupiah(laporan.diskon)], 
  ]; 
 
  return ( 
    <> 
      <JudulHalaman bagian="Laporan" judul="Laporan penjualan" keterangan="Tinjau pendapatan dan 
potongan Promo Roti Pagi."> 
        {laporan && ( 
          <a href={`/api/laporan?dari=${periode.dari}&sampai=${periode.sampai}`} 
className={kelasTombol()}> 
            Unduh PDF 
          </a> 
        )} 
      </JudulHalaman> 
      <Form action="/dashboard/laporan" className="kartu flex flex-wrap items-end gap-3 text-sm font
medium"> 
        <label className="flex flex-col gap-1.5"> 
          Dari 
          <input type="date" name="dari" defaultValue={periode.dari ?? query.dari} className="isian" 
/> 
        </label> 
        <label className="flex flex-col gap-1.5"> 
          Sampai 
          <input type="date" name="sampai" defaultValue={periode.sampai ?? query.sampai} 
className="isian" /> 
        </label> 
        <Button type="submit" variant="outline">Tampilkan</Button> 
      </Form> 
      <Pemberitahuan error={periode.error} /> 
      {laporan && ( 
        <> 
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-4"> 
            {kartu.map(([label, nilai]) => ( 
              <div key={label} className="kartu"> 
139 
                <p className="text-sm text-muted-foreground">{label}</p> 
                <p className="font-heading text-2xl font-semibold">{nilai}</p> 
              </div> 
            ))} 
          </div> 
          <section className="kartu flex flex-col gap-3"> 
            <h2 className="font-heading text-xl font-semibold">Pendapatan per hari</h2> 
            <ul className="flex flex-col gap-2 text-sm"> 
              {laporan.perHari.map((h) => ( 
                <li key={h.tanggal} className="grid grid-cols-[8.5rem_1fr_6.5rem] items-center gap
3"> 
                  <span>{formatTanggal(h.tanggal)}</span> 
                  <span aria-hidden className="h-2.5 overflow-hidden rounded-full bg-secondary"> 
                    <span className="block h-full rounded-full bg-promo" style={{ width: 
`${(h.pendapatan / tertinggi) * 100}%` }} /> 
                  </span> 
                  <span className="text-right font-semibold">{formatRupiah(h.pendapatan)}</span> 
                </li> 
              ))} 
            </ul> 
          </section> 
        </> 
      )} 
    </> 
  ); 
} 