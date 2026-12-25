"use client"; 
 
import { useEffect, useState } from "react"; 
import Link from "next/link"; 
import { useRouter } from "next/navigation"; 
82 
import { kirimJson } from "@/lib/kirim"; 
import { RingkasanHarga } from "@/components/keranjang/ringkasan-harga"; 
import { Button, kelasTombol } from "@/components/ui/button"; 
import { Pemberitahuan } from "@/components/ui/pemberitahuan"; 
 
const METODE = [ 
  ["AMBIL_DI_TOKO", "Ambil di toko"], 
  ["DIANTAR", "Diantar"], 
]; 
 
// alamat: daftar alamat pembeli, masing-masing sudah berisi ongkir (null = di luar jangkauan). 
// sisa: milidetik sampai promo selesai menurut server, atau null jika tidak ada potongan. 
export function FormCheckout({ alamat, subtotal, totalDiskon, jamSelesai, sisa, children }) { 
  const router = useRouter(); 
  const [metode, setMetode] = useState("AMBIL_DI_TOKO"); 
  const [alamatId, setAlamatId] = useState(alamat[0]?.id); 
  const [error, setError] = useState(""); 
  const [habis, setHabis] = useState(false); 
  const [proses, setProses] = useState(false); 
  const diantar = metode === "DIANTAR"; 
  const tujuan = alamat.find((a) => a.id === alamatId); 
  const ongkir = diantar ? (tujuan?.ongkir ?? 0) : 0; 
  const tidakBisa = diantar && (!tujuan || tujuan.ongkir === null); 
 
  // Saat promo berakhir, muat ulang harga dari server. 
  useEffect(() => { 
    if (sisa === null) return; 
    const tunggu = setTimeout(() => { 
      setHabis(true); 
      router.refresh(); 
    }, sisa + 1000); 
    return () => clearTimeout(tunggu); 
  }, [sisa, router]); 
 
  async function pesan(event) { 
    event.preventDefault(); 
    setProses(true); 
    const hasil = await kirimJson("/api/pesanan", "POST", { 
      metode, 
      alamatId: diantar ? alamatId : undefined, 
      catatan: new FormData(event.currentTarget).get("catatan"), 
      totalTampil: subtotal - totalDiskon + ongkir, 
    }); 
    if (hasil.error) { 
      setProses(false); 
      setError(hasil.error); 
    } else { 
      router.push(`/checkout/berhasil?kode=${hasil.data.kode}`); 
    } 
    router.refresh(); 
  } 
 
  return ( 
    <form onSubmit={pesan} className="grid gap-4 md:grid-cols-[2fr_1fr]"> 
      <div className="flex flex-col gap-4"> 
        {habis && totalDiskon === 0 && <Pemberitahuan error="Promo pagi sudah berakhir, harga kembali 
normal" />} 
        <fieldset className="kartu flex flex-col gap-3"> 
          <legend className="sr-only">Cara menerima</legend> 
          <h2 className="font-heading text-xl font-semibold">Cara menerima</h2> 
          <div className="flex gap-2"> 
            {METODE.map(([nilai, label]) => ( 
              <label 
                key={nilai} 
                className="cursor-pointer rounded-xl border border-border px-4 py-2.5 text-sm font
semibold has-checked:border-butter has-checked:bg-butter has-focus-visible:ring-3 has-focus
visible:ring-ring/40" 
              > 
                <input type="radio" name="metode" value={nilai} checked={metode === nilai} 
onChange={() => setMetode(nilai)} className="sr-only" /> 
                {label} 
              </label> 
            ))}
             </div> 
          {!diantar && ( 
            <p className="text-sm"> 
              <span className="font-semibold">Sisarasa · Jl. Riau, Bandung</span> 
              <br /> 
              <span className="text-muted-foreground">Ambil setiap hari pukul 06.00–19.00 WIB, 
setelah status menjadi Siap diambil.</span> 
            </p> 
          )} 
          {diantar && alamat.length > 0 && ( 
            <label className="flex flex-col gap-1.5 text-sm font-medium"> 
              Alamat pengiriman 
              <select value={alamatId} onChange={(e) => setAlamatId(Number(e.target.value))} 
className="isian"> 
                {alamat.map((a) => ( 
                  <option key={a.id} value={a.id}> 
                    {a.label} · {a.penerima}, {a.detail}, {a.kecamatan}, {a.kota} 
                  </option> 
                ))} 
              </select> 
            </label> 
          )} 
          {diantar && tujuan?.ongkir === null && <Pemberitahuan error={`Kami belum bisa mengantar ke 
${tujuan.kota}`} />} 
          {diantar && ( 
            <Link href="/profil/alamat/baru" className={kelasTombol({ variant: "outline", className: 
"w-fit" })}> 
              Tambah alamat → 
            </Link> 
          )} 
        </fieldset> 
        <section className="kartu flex flex-col gap-3"> 
          <h2 className="font-heading text-xl font-semibold">{diantar ? "Bayar di tempat (COD)" : 
"Bayar saat ambil di toko"}</h2> 
          <label className="flex flex-col gap-1.5 text-sm font-medium"> 
            Catatan untuk toko (opsional) 
            <input name="catatan" maxLength={200} placeholder="Contoh: tolong pisahkan kemasannya" 
className="isian" /> 
          </label> 
        </section> 
        {children} 
      </div> 
      <RingkasanHarga subtotal={subtotal} totalDiskon={totalDiskon} ongkir={ongkir} 
jamSelesai={jamSelesai}> 
        <Pemberitahuan error={error} /> 
        <Button type="submit" disabled={proses || tidakBisa}> 
          {proses ? "Membuat pesanan..." : "Buat pesanan →"} 
        </Button> 
      </RingkasanHarga> 
    </form> 
  ); 
} 