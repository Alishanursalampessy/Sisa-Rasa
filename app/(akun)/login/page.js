import { FormAkun } from "@/components/akun/form-akun";
import { KartuAkun } from "@/components/akun/kartu-akun";

export const metadata = { title: "Masuk" };

export default function HalamanLogin() {
  return (
    <KartuAkun
      judul="Selamat datang kembali."
      keterangan="Masuk untuk memesan dan melacak roti favoritmu."
    >
      <FormAkun mode="masuk" />
    </KartuAkun>
  );
}
