import Image from "next/image";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
// Kartu dua kolom untuk /login dan /register: foto toko di samping form.
// Yang sudah login langsung dialihkan sesuai role.
export async function KartuAkun({ judul, keterangan, children }) {
  const session = await getSession();
  if (session) redirect(session.user.role === "admin" ? "/dashboard" : "/");
  return (
    <main className="wadah flex-1 py-8 md:py-12">
      <div className="grid overflow-hidden rounded-3xl bg-card md:grid-cols-2">
        <div className="relative order-last min-h-56 md:order-first md:min-h-[30rem]">
          <Image
            src="/foto/toko.jpg"
            alt="Etalase roti di toko Sisarasa"
            fill
            sizes="(min-width: 
768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-4 p-6 md:p-8">
          <p className="label-kecil">Akun Sisarasa</p>
          <h1 className="font-heading text-3xl font-semibold lg:text-4xl">
            {judul}
          </h1>
          <p className="text-muted-foreground">{keterangan}</p>
          {children}
        </div>
      </div>
    </main>
  );
}
