"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { formatRupiah } from "@/lib/format";
import { kelasTombol } from "@/components/ui/button";
// Tampil di beranda, menu, detail roti, dan keranjang saat keranjang tidak kosong.
export function BarKeranjang({ jumlah, total }) {
  const pathname = usePathname();
  const diKeranjang = pathname === "/keranjang";
  const tampil =
    jumlah > 0 &&
    (pathname === "/" ||
      diKeranjang ||
      pathname === "/menu" ||
      pathname.startsWith("/roti/"));
  if (!tampil) return null;
  return (
    <div className="sticky bottom-20 z-20 mt-auto px-4 pb-2 lg:hidden">
      <Link
        href={diKeranjang ? "/checkout" : "/keranjang"}
        className={kelasTombol({ className: "wfull shadow-lg" })}
      >
        {jumlah} item · {formatRupiah(total)}
        <span className="ml-3">
          {diKeranjang ? "Lanjut →" : "Lihat keranjang →"}
        </span>
      </Link>
    </div>
  );
}
