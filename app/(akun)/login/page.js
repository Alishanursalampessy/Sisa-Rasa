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

import { googleAktif } from "@/lib/auth";
import { FormAkun } from "@/components/akun/form-akun";
import { KartuAkun } from "@/components/akun/kartu-akun";
import { TombolGoogle } from "@/components/akun/tombol-google";
export const metadata = { title: "Masuk" };
export default async function HalamanLogin({ searchParams }) {
  const { error } = await searchParams;
  return (
    <KartuAkun
      judul="Selamat datang kembali."
      keterangan="Masuk untuk memesan dan melacak roti 
favoritmu."
    >
      <FormAkun mode="masuk" />
      {googleAktif && <TombolGoogle gagal={Boolean(error)} />}
    </KartuAkun>
  );
}
