import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { wajibLogin } from "@/lib/session";
import { AksiAlamat } from "@/components/akun/aksi-alamat";
import { kelasTombol } from "@/components/ui/button";
export const metadata = { title: "Buku alamat" };
export default async function HalamanAlamat() {
  const user = await wajibLogin();
  const alamat = await prisma.alamat.findMany({
    where: { userId: user.id },
    orderBy: [{ utama: "desc" }, { id: "asc" }],
  });
  return (
    <section className="kartu flex flex-col gap-4">
      <h1 className="font-heading text-3xl font-semibold">Buku alamat</h1>
      {alamat.length === 0 && (
        <p className="text-muted-foreground">Belum ada alamat tersimpan.</p>
      )}
      <ul className="flex flex-col gap-3">
        {alamat.map((a) => (
          <li
            key={a.id}
            className={`flex flex-col gap-2 rounded-xl p-4 text-sm ${a.utama ? "bgsecondary" : "border border-border"}`}
          >
            <p className="font-semibold">
              {a.label}
              {a.utama && " · Alamat utama"}
            </p>
            <p className="text-muted-foreground">
              {a.penerima} · {a.noHp}
              <br />
              {a.detail}, {a.kecamatan}, {a.kota}, {a.provinsi}
            </p>
            <AksiAlamat id={a.id} label={a.label} utama={a.utama} />
          </li>
        ))}
      </ul>
      <Link
        href="/profil/alamat/baru"
        className={kelasTombol({ className: "w-fit" })}
      >
        Tambah alamat +
      </Link>
    </section>
  );
}
