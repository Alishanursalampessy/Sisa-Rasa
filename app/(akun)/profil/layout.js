import { wajibLogin } from "@/lib/session";
import { MenuAkun } from "@/components/akun/menu-akun";
// Kerangka /profil dan /profil/alamat: menu akun di samping, isi halaman di kanan.
export default async function LayoutProfil({ children }) {
  const user = await wajibLogin();

  return (
    <main className="wadah flex-1 py-8">
      <p className="label-kecil">Akun pembeli</p>
      <div className="mt-2 grid gap-4 md:grid-cols-[15rem_1fr]">
        <MenuAkun nama={user.name} email={user.email} />
        <div className="min-w-0">{children}</div>
      </div>
    </main>
  );
}
