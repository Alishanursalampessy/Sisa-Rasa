import { KerangkaToko } from "@/components/layout/kerangka-toko";
import { TidakDitemukan } from "@/components/layout/tidak-ditemukan";

export const metadata = { title: "Halaman tidak ditemukan" };

export default function AlamatTidakAda() {
  return (
    <KerangkaToko>
      <TidakDitemukan />
    </KerangkaToko>
  );
}