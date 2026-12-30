import Link from "next/link";
import { getSession } from "@/lib/session";
import { TautanMenu } from "@/components/layout/tautan-menu";
import { PenandaPromo } from "@/components/promo/penanda-promo";
import { Logo } from "@/components/layout/logo";

const kelas = "rounded-lg px-3 py-2 text-sm font-semibold hover:bg-secondary";
// Logo di semua layar. Menu hanya tampil di desktop, HP dan tablet memakai NavBawah.
export async function Header({ jumlahKeranjang }) {
  const session = await getSession();
  const admin = session?.user.role === "admin";
  return (
    <header className="bg-card">
      <div className="wadah grid h-16 grid-cols-[auto_1fr_auto] items-center gap-4">
        <Logo />

        <div className="justify-self-center">
          <PenandaPromo />
        </div>

        <div className="hidden items-center gap-1 lg:flex">
          <nav aria-label="Menu utama" className="flex gap-1">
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
          <nav aria-label="Menu akun" className="ml-1 flex gap-1">
            <TautanMenu href="/keranjang" className={kelas}>
              Keranjang
              {jumlahKeranjang > 0 && (
                <span key={jumlahKeranjang} className="letup">
                  &nbsp;({jumlahKeranjang})
                </span>
              )}
            </TautanMenu>
            <TautanMenu href="/pesanan" className={kelas}>
              Pesanan
            </TautanMenu>
            <Link
              href={!session ? "/login" : admin ? "/dashboard" : "/profil"}
              className="rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/85"
            >
              {!session ? "Masuk" : admin ? "Dashboard" : "Akun"}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}