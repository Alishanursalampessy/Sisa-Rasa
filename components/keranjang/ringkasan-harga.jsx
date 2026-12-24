import { formatRupiah } from "@/lib/format"; 
import { jamTampil } from "@/lib/promo";
function Baris({ label, nilai }) { return (
<div className="flex justify-between gap-4 text-sm">
<dt className="text-muted-foreground">{label}</dt>
<dd className="font-semibold">{nilai}</dd>
</div>
);
}

// Kartu ringkasan harga untuk keranjang dan checkout. children = tombol lanjut.
export function RingkasanHarga({ subtotal, totalDiskon, ongkir, jamSelesai, children }) { return (
<section className="kartu flex h-fit flex-col gap-3">
<h2 className="font-heading text-xl font-semibold">Ringkasan harga</h2>
<dl className="flex flex-col gap-2">
<Baris label="Subtotal" nilai={formatRupiah(subtotal)} />
{totalDiskon > 0 && <Baris label="Diskon Promo Roti Pagi" nilai={`−${formatRupiah(totalDiskon)}`} />}
{ongkir !== undefined && <Baris label="Ongkir" nilai={formatRupiah(ongkir)} />}
<div className="flex items-baseline justify-between gap-4 pt-1">
<dt className="font-semibold">Total</dt>
<dd className="text-xl font-semibold text-primary">{formatRupiah(subtotal - totalDiskon + (ongkir ?? 0))}</dd>
</div>
</dl>
{children}
{totalDiskon > 0 && <p className="text-xs text-muted-foreground">Harga promo berlaku hingga sebelum {jamTampil(jamSelesai)} WIB.</p>}
</section>
);
}
