import { wajibLogin } from "@/lib/session";
import { ambilKecamatan, ambilKota, ambilProvinsi } from "@/lib/wilayah";
import { FormAlamat } from "@/components/akun/form-alamat";
export const metadata = { title: "Tambah alamat" };
export default async function HalamanAlamatBaru({ searchParams }) {
  await wajibLogin();
  const { provinsi = "", kota = "" } = await searchParams;
  const [daftarProvinsi, daftarKota, daftarKecamatan] = await Promise.all([
    ambilProvinsi(),
    ambilKota(provinsi),
    ambilKecamatan(kota),
  ]);
  return (
    <section className="kartu flex flex-col gap-4">
      <h1 className="font-heading text-3xl font-semibold">Tambah alamat</h1>
      <FormAlamat
        provinsi={provinsi}
        kota={kota}
        daftarProvinsi={daftarProvinsi}
        daftarKota={daftarKota}
        daftarKecamatan={daftarKecamatan}
      />
    </section>
  );
}
