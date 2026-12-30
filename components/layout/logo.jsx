import Image from "next/image";
import Link from "next/link";

// Logo SisaRasa: ikon di kiri, tulisan di kanan.
// Pakai terang di latar gelap (footer dan sidebar admin).
export function Logo({ href = "/", terang = false }) {
  return (
    <Link href={href} className="logo flex items-center gap-2">
      <Image
        src="/logo/ikon.png"
        alt=""
        width={241}
        height={252}
        preload
        className="logo-ikon h-9 w-auto sm:h-10"
      />
      <Image
        src={terang ? "/logo/teks-terang.png" : "/logo/teks.png"}
        alt="SisaRasa Bakery"
        width={331}
        height={93}
        preload
        className="h-6 w-auto sm:h-8"
      />
    </Link>
  );
}