import Link from "next/link";
import { formatRupiah, formatWaktu } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { wajibLogin } from "@/lib/session";
import { LencanaStatus } from "@/components/pesanan/lencana-status";
import { kelasTombol } from "@/components/ui/button";

export const metadata = { title: "Riwayat pesanan" };

export default async function HalamanRiwayat() {
    const user = await wajibLogin();
    // shortcut: hanya 50 pesanan terbaru, tambah halaman jika pembeli punya lebih banyak
    const pesanan = await prisma.pesanan.findMany({
        where: { userId: user.id },
        orderBy: { id: "desc" },
        take: 50,
        include: { items: { include: { produk: { select: { nama: true } } } } },
    });

    return (
        <main className="wadah flex flex-1 flex-col gap-5 py-8">
            <div>
                <p className="label-kecil">Akun / Pesanan</p>
                <h1 className="font-heading text-4xl font-semibold">Riwayat pesanan</h1>
                <p className="mt-1 text-muted-foreground">
                    Cek pesanan berjalan dan pembelian sebelumnya.
                </p>
            </div>

            {pesanan.length === 0 && (
                <div className="kartu flex max-w-xl flex-col items-start gap-3">
                    <p>Belum ada pesanan.</p>
                    <Link href="/menu" className={kelasTombol()}>
                        Jelajahi menu→
                    </Link>
                </div>
            )}

            <ul className="flex max-w-3xl flex-col gap-4">
                {pesanan.map((p) => (
                    <li key={p.id} className="kartu flex flex-col gap-2 text-sm">
                        <div className="flex items-center justify-between gap-3">
                            <p className="text-base font-semibold">{p.kode}</p>
                            <LencanaStatus status={p.status} />
                        </div>

                        <div className="flex justify-between gap-3">
                            <p className="text-muted-foreground">
                                {p.items
                                    .map((i) => `${i.produk.nama} × ${i.jumlah}`)
                                    .join(", ")}
                                <br />
                                {formatWaktu(p.createdAt)}
                            </p>
                            <p className="font-semibold">{formatRupiah(p.total)}</p>
                        </div>

                        <Link
                            href={`/pesanan/${p.kode}`}
                            className={kelasTombol({
                                variant: "outline",
                                size: "sm",
                                className: "w-fit",
                            })}
                        >
                            Lihat detail→
                        </Link>
                    </li>
                ))}
            </ul>
        </main>
    );
}