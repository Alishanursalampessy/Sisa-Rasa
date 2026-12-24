import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { NavBawah } from "@/components/layout/nav-bawah";
// Jumlah semua roti di keranjang user yang login, 0 untuk tamu.
async function hitungKeranjang() {
  const session = await getSession();
  if (!session) return 0;
  const hasil = await prisma.itemKeranjang.aggregate({
    where: { userId: session.user.id },
    _sum: { jumlah: true },
  });
  return hasil._sum.jumlah ?? 0;
}
38;
// Header, isi halaman, footer, dan nav bawah untuk semua halaman toko.
export async function KerangkaToko({ children }) {
  const jumlahKeranjang = await hitungKeranjang();
  return (
    <div className="flex min-h-dvh flex-col pb-20 lg:pb-0">
      <Header jumlahKeranjang={jumlahKeranjang} />
      {children}
      <Footer />
      <NavBawah jumlahKeranjang={jumlahKeranjang} />
    </div>
  );
}
