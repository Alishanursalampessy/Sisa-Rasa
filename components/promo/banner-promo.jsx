import Image from "next/image";
import Link from "next/link";
import { kelasTombol } from "@/components/ui/button";
// Banner besar di beranda.
export function BannerPromo() {
 return (
 <section className="grid overflow-hidden rounded-3xl bg-kopi text-primary-foreground md:gridcols-[5fr_6fr]">
 <div className="flex flex-col items-start gap-4 p-6 md:p-8">
 <p className="label-kecil text-butter">01 / Promo Roti Pagi</p>
 <h1 className="font-heading text-4xl leading-tight font-semibold lg:text-5xl">Pagi hangat,
roti baru matang.</h1>
 <p>Dipanggang setiap pagi di Bandung.</p>
 <Link href="/menu" className={kelasTombol({ className: "bg-butter text-foreground hover:bgbutter/85" })}>
 Lihat menu roti →
 </Link>
 </div>
 <div className="relative min-h-52">
 <Image src="/foto/croissant-butter.jpg" alt="Croissant butter bertabur gula halus" fill
preload sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
 </div>
 </section>
 );
}