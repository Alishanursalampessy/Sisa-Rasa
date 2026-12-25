import { ambilKeranjang } from "@/lib/keranjang";
import { getSession } from "@/lib/session";
import { BarKeranjang } from "@/components/keranjang/bar-keranjang";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { NavBawah } from "@/components/layout/nav-bawah";
// Header, isi halaman, footer, dan nav bawah untuk semua halaman toko.
export async function KerangkaToko({ children }) {
  const session = await getSession();
  const { rincian, total } = session
    ? await ambilKeranjang(session.user.id)
    : { rincian: [], total: 0 };
  const jumlah = rincian.reduce((n, r) => n + r.jumlah, 0);
  return (
    <div className="flex min-h-dvh flex-col pb-20 lg:pb-0">
      <Header jumlahKeranjang={jumlah} />
      {children}
      <Footer />
      <BarKeranjang jumlah={jumlah} total={total} />
      <NavBawah jumlahKeranjang={jumlah} />
    </div>
  );
}
