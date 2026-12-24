import Link from "next/link";
export function Footer() {
  return (
    <footer className="mt-10 bg-kopi text-primary-foreground">
      <div
        className="wadah flex flex-col items-center gap-2 py-6 text-center text-sm md:flex-row 
md:justify-between md:text-left"
      >
        <p className="font-heading text-xl font-semibold">Sisarasa.</p>
        <p>Jl. Riau, Bandung, Jawa Barat · Buka setiap hari 06.00–19.00 WIB</p>
        <Link
          href="/tentang"
          className="font-semibold text-butter hover:underline"
        >
          Tentang toko →
        </Link>
      </div>
    </footer>
  );
}
