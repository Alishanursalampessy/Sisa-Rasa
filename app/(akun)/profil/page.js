import { prisma } from "@/lib/prisma";
import { wajibLogin } from "@/lib/session";
import { FormProfil } from "@/components/akun/form-profil";
export const metadata = { title: "Profil" };
export default async function HalamanProfil() {
  const user = await wajibLogin();
  const alamat = await prisma.alamat.findFirst({
    where: { userId: user.id, utama: true },
  });
  return (
    <section className="kartu flex flex-col gap-4">
      <h1 className="font-heading text-3xl font-semibold">Profil saya</h1>
      <FormProfil nama={user.name} email={user.email} noHp={alamat?.noHp} />
    </section>
  );
}
