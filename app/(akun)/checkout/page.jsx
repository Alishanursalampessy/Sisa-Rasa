import { redirect } from "next/navigation";
import { formatRupiah } from "@/lib/format";
import { ambilKeranjang } from "@/lib/keranjang";
import { hitungOngkir } from "@/lib/ongkir";
import { prisma } from "@/lib/prisma";
import { sisaPromo } from "@/lib/promo";
import { ambilPromo } from "@/lib/promo-db";
import { wajibLogin } from "@/lib/session";
import { FormCheckout } from "@/components/pesanan/form-checkout";

export const metadata = { title: "Checkout" };

export default async function HalamanCheckout() {
  const user = await wajibLogin();
  const [{ rincian, subtotal, totalDiskon, jamSelesai }, promo, alamat] =
    await Promise.all([
      ambilKeranjang(user.id),
      ambilPromo(),

      prisma.alamat.findMany({
        where: { userId: user.id },
        orderBy: [{ utama: "desc" }, { id: "asc" }],
      }),
    ]);
  if (rincian.length === 0) redirect("/keranjang");

  return (
    <main className="wadah flex flex-1 flex-col gap-5 py-8">
      <div>
        <p className="label-kecil">02 / Pesan roti</p>
        <h1 className="font-heading text-4xl font-semibold">Checkout</h1>
        <p className="mt-1 text-muted-foreground">
          Pilih cara menerima pesananmu.
        </p>
      </div>
      <FormCheckout
        alamat={alamat.map((a) => ({ ...a, ongkir: hitungOngkir(a.kota) }))}
        subtotal={subtotal}
        totalDiskon={totalDiskon}
        jamSelesai={jamSelesai}
        sisa={totalDiskon > 0 ? sisaPromo(promo) : null}
      >
        <section className="kartu flex flex-col gap-3">
          <h2 className="font-heading text-xl font-semibold">Rincian produk</h2>
          <ul className="flex flex-col gap-2 text-sm">
            {rincian.map(({ produk, jumlah, hargaSatuan, sedangPromo }) => (
              <li key={produk.id} className="flex justify-between gap-3">
                <span>
                  {jumlah} × {produk.nama}
                  {sedangPromo && (
                    <span className="ml-2 text-xs font-semibold text-promo-teks">
                      Promo pagi
                    </span>
                  )}
                </span>
                <span className="font-semibold">
                  {formatRupiah(hargaSatuan * jumlah)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </FormCheckout>
    </main>
  );
}
import { redirect } from "next/navigation"; 
import { formatRupiah } from "@/lib/format"; 
import { ambilKeranjang } from "@/lib/keranjang"; 
import { hitungOngkir } from "@/lib/ongkir"; 
import { prisma } from "@/lib/prisma"; 
import { sisaPromo } from "@/lib/promo"; 
import { ambilPromo } from "@/lib/promo-db"; 
import { wajibLogin } from "@/lib/session"; 
import { FormCheckout } from "@/components/pesanan/form-checkout"; 
 
export const metadata = { title: "Checkout" }; 
 
export default async function HalamanCheckout() { 
  const user = await wajibLogin(); 
  const [{ rincian, subtotal, totalDiskon, jamSelesai }, promo, alamat] = await Promise.all([ 
    ambilKeranjang(user.id), 
    ambilPromo(), 
    prisma.alamat.findMany({ where: { userId: user.id }, orderBy: [{ utama: "desc" }, { id: "asc" }] 
}), 
  ]); 
  if (rincian.length === 0) redirect("/keranjang"); 
 
  return ( 
    <main className="wadah flex flex-1 flex-col gap-5 py-8"> 
      <div> 
        <p className="label-kecil">02 / Pesan roti</p> 
        <h1 className="font-heading text-4xl font-semibold">Checkout</h1> 
        <p className="mt-1 text-muted-foreground">Pilih cara menerima pesananmu.</p> 
      </div> 
      <FormCheckout 
        alamat={alamat.map((a) => ({ ...a, ongkir: hitungOngkir(a.kota) }))} 
        subtotal={subtotal} 
        totalDiskon={totalDiskon} 
        jamSelesai={jamSelesai} 
        sisa={totalDiskon > 0 ? sisaPromo(promo) : null} 
      > 
        <section className="kartu flex flex-col gap-3"> 
          <h2 className="font-heading text-xl font-semibold">Rincian produk</h2> 
          <ul className="flex flex-col gap-2 text-sm"> 
            {rincian.map(({ produk, jumlah, hargaSatuan, sedangPromo }) => ( 
              <li key={produk.id} className="flex justify-between gap-3"> 
                <span> 
                  {jumlah} × {produk.nama} 
                  {sedangPromo && <span className="ml-2 text-xs font-semibold text-promo-teks">Promo 
pagi</span>} 
                </span> 
                <span className="font-semibold">{formatRupiah(hargaSatuan * jumlah)}</span> 
              </li> 
            ))} 
          </ul> 
        </section> 
      </FormCheckout> 
    </main> 
  ); 
} 
