import Link from "next/link";
import { getSession } from "@/lib/session";
import { TautanMenu } from "@/components/layout/tautan-menu";
const kelas = "rounded-lg px-3 py-2 text-sm font-semibold hover:bg-secondary";
// Logo di semua layar. Menu hanya tampil di desktop, HP dan tablet memakai NavBawah.
export async function Header({ jumlahKeranjang }) {
  const session = await getSession();
  const admin = session?.user.role === "admin";
  return (
    <header className="bg-card">
      <div className="wadah flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-heading text-2xl font-semibold">Sisarasa.</span>
          <span
            className="hidden text-[10px] font-semibold tracking-wide text-primary uppercase 
sm:inline"
          >
            Toko roti
          </span>
        </Link>
        <nav aria-label="Menu utama" className="hidden gap-1 lg:flex">
          <TautanMenu href="/" className={kelas}>
            Beranda
          </TautanMenu>
          <TautanMenu href="/menu" className={kelas}>
            Menu roti
          </TautanMenu>
          <TautanMenu href="/tentang" className={kelas}>
            Tentang
          </TautanMenu>
        </nav>
        <nav aria-label="Menu akun" className="hidden gap-1 lg:flex">
          <TautanMenu href="/keranjang" className={kelas}>
            Keranjang{jumlahKeranjang > 0 && ` (${jumlahKeranjang})`}
          </TautanMenu>
          <TautanMenu href="/pesanan" className={kelas}>
            Pesanan
          </TautanMenu>
          <Link
            href={!session ? "/login" : admin ? "/dashboard" : "/profil"}
            className="rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground 
hover:bg-primary/85"
          >
            {!session ? "Masuk" : admin ? "Dashboard" : "Akun"}
          </Link>
        </nav>
      </div>
    </header>
  );
}
