import Link from "next/link";
import { ambilFavorit } from "@/lib/produk";
import { BannerPromo } from "@/components/promo/banner-promo";
import { GridRoti } from "@/components/roti/kartu-roti";
import { kelasTombol } from "@/components/ui/button";

export default async function Beranda() {
    const favorit = await ambilFavorit();

    return (
        <main className="wadah flex flex-1 flex-col gap-8 py-6">
            <BannerPromo />

            <section className="flex flex-col gap-4">
                <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                        <p className="label-kecil">02 / Dari oven</p>
                        <h2 className="font-heading text-3xl font-semibold">
                            Favorit pagi ini
                        </h2>
                    </div>

                    <Link
                        href="/menu"
                        className={kelasTombol({ variant: "outline" })}
                    >
                        Lihat semua menu→
                    </Link>
                </div>

                <GridRoti roti={favorit} />
            </section>

            <section className="flex flex-wrap items-center gap-4 rounded-2xl bg-secondary p-5">
                <h2 className="font-heading text-xl font-semibold">
                    Dari oven kami di Bandung.
                </h2>
                <Link
                    href="/tentang"
                    className={kelasTombol({ variant: "outline" })}
                >
                    Kenali toko→
                </Link>
            </section>
        </main>
    );
}