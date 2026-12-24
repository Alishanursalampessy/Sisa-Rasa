import { FormAkun } from "@/components/akun/form-akun";
import { KartuAkun } from "@/components/akun/kartu-akun";
export const metadata = { title: "Daftar" };
export default function HalamanRegister() {
  return (
    <KartuAkun
      judul="Buat akun pembeli"
      keterangan="Simpan alamat dan pantau pesanan dalam satu 
akun."
    >
      <FormAkun mode="daftar" />
    </KartuAkun>
  );
}
