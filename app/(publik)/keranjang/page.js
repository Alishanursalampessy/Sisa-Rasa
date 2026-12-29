import { redirect } from "next/navigation";
import { ambilKeranjang } from "@/lib/keranjang";
import { getSession } from "@/lib/session";

export const dynamic = "force-dynamic";

function formatRupiah(nilai = 0) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nilai);
}

function jamTampil(jam) {
  return jam ?? "—";
}

function kelasTombol() {
  return "inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 font-semibold text-white";
}

function Baris({ label, nilai }) {
  return (
    <div className="flex justify-between gap-4 text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-semibold">{nilai}</dd>
    </div>
  );
}

// Kartu ringkasan harga untuk keranjang dan checkout. children = tombol lanjut.
export function RingkasanHarga({
  subtotal,
  totalDiskon,
  ongkir,
  jamSelesai,
  children,
}) {
  return (
    <section className="kartu flex h-fit flex-col gap-3">
      <h2 className="font-heading text-xl font-semibold">Ringkasan harga</h2>
      <dl className="flex flex-col gap-2">
        <Baris label="Subtotal" nilai={formatRupiah(subtotal)} />
        {totalDiskon > 0 && (
          <Baris
            label="Diskon Promo Roti Pagi"
            nilai={`−${formatRupiah(totalDiskon)}`}
          />
        )}
        {ongkir !== undefined && (
          <Baris label="Ongkir" nilai={formatRupiah(ongkir)} />
        )}
        <div className="flex items-baseline justify-between gap-4 pt-1">
          <dt className="font-semibold">Total</dt>
          <dd className="text-xl font-semibold text-primary">
            {formatRupiah(subtotal - totalDiskon + (ongkir ?? 0))}
          </dd>
        </div>
      </dl>
      {children}
      {totalDiskon > 0 && (
        <p className="text-xs text-muted-foreground">
          Harga promo berlaku hingga sebelum {jamTampil(jamSelesai)} WIB.
        </p>
      )}
    </section>
  );
}

export default async function KeranjangPage() {
  const session = await getSession();
  if (!session?.user) {
    redirect("/login");
  }

  const data = await ambilKeranjang(session.user.id);
  const {
    rincian = [],
    subtotal = 0,
    totalDiskon = 0,
    ongkir,
    jamSelesai,
    persenPromo = 0,
  } = data ?? {};

  return (
    <main className="wadah flex flex-1 flex-col gap-6 py-6">
      <div>
        <h1 className="font-heading text-4xl font-semibold">Keranjang</h1>
        <p className="mt-1 text-muted-foreground">
          Roti pilihanmu siap dipesan.
        </p>
      </div>

      {rincian.length === 0 ? (
        <section className="kartu flex flex-col items-center gap-3 py-10 text-center">
          <h2 className="font-heading text-xl font-semibold">
            Keranjang masih kosong
          </h2>
          <p className="text-sm text-muted-foreground">
            Tambahkan roti favoritmu dan nikmati kesegaran dari Sisa Rasa.
          </p>
          <a href="/menu" className={kelasTombol()}>
            Jelajahi roti
          </a>
        </section>
      ) : (
        <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
          <section className="kartu flex flex-col gap-4">
            <h2 className="font-heading text-xl font-semibold">
              Item di keranjang
            </h2>
            <ul className="flex flex-col divide-y divide-border">
              {rincian.map(({ produk, jumlah, hargaSatuan, sedangPromo }) => (
                <li
                  key={produk.id}
                  className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-secondary">
                      {produk.fotoUrl && (
                        <img
                          src={produk.fotoUrl}
                          alt=""
                          className="size-full object-cover"
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <a
                        href={`/roti/${produk.slug}`}
                        className="font-heading text-lg font-semibold hover:underline"
                      >
                        {produk.nama}
                      </a>
                      <p className="text-xs font-semibold text-promo-teks">
                        {jumlah} buah
                        {sedangPromo && ` · Promo pagi −${persenPromo}%`}
                      </p>
                    </div>
                    <p className="font-semibold">
                      {formatRupiah(hargaSatuan * jumlah)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <RingkasanHarga
            subtotal={subtotal}
            totalDiskon={totalDiskon}
            ongkir={ongkir}
            jamSelesai={jamSelesai}
          >
            <a href="/checkout" className={kelasTombol()}>
              Lanjut ke checkout →
            </a>
          </RingkasanHarga>
        </div>
      )}
    </main>
  );
}
