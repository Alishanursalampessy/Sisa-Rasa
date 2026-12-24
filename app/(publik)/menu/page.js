import { ambilMenu } from "@/lib/produk";
import { GridRoti } from "@/components/roti/kartu-roti";

export const metadata = {
  title: "Menu roti",
  description: "Semua roti Sisarasa, dari roti tawar sampai pastry.",
};

export default async function HalamanMenu() {
  const roti = await ambilMenu();

  return (
    <main className="wadah flex flex-1 flex-col gap-5 py-8">
      <div>
        <p className="label-kecil">Etalase / Toko roti Sisarasa</p>
        <h1 className="font-heading text-4xl font-semibold">Menu roti</h1>
        <p className="mt-2 text-muted-foreground">
          Dari roti pagi yang ringan sampai camilan sore.
        </p>
      </div>
      <GridRoti roti={roti} />
    </main>
  );
}