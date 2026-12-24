"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Button, kelasTombol } from "@/components/ui/button";
const kelas = kelasTombol({ variant: "outline" });
// Kartu menu di samping halaman profil dan alamat.
export function MenuAkun({ nama, email }) {
  const router = useRouter();
  async function keluar() {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  }
  return (
    <aside className="order-last flex h-fit flex-col gap-3 rounded-2xl bg-secondary p-5 md:orderfirst">
      <div>
        <p className="font-heading text-xl font-semibold">{nama}</p>
        <p className="text-sm break-all text-muted-foreground">{email}</p>
      </div>
      <Link href="/profil" className={kelas}>
        Profil saya
      </Link>
      <Link href="/profil/alamat" className={kelas}>
        Buku alamat
      </Link>
      <Link href="/pesanan" className={kelas}>
        Riwayat pesanan
      </Link>
      <Button variant="outline" onClick={keluar}>
        Keluar
      </Button>
    </aside>
  );
}
