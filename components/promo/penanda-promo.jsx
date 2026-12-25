import Link from "next/link";
import { jamTampil } from "@/lib/promo";
import { ambilPromo } from "@/lib/promo-db";
// Penanda kecil di header HP dan tablet. Tidak tampil jika promo dimatikan.
export async function PenandaPromo() {
  const promo = await ambilPromo();
  if (!promo?.aktif) return null;
  return (
    <Link
      href="/menu?promo=pagi"
      className="rounded-xl bg-secondary px-3 py-2 text-xs font-semibold 
text-primary lg:hidden"
    >
      Promo {jamTampil(promo.jamMulai)}–{jamTampil(promo.jamSelesai)} WIB
    </Link>
  );
}
