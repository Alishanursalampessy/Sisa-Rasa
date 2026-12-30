import {
  House,
  NotebookText,
  ReceiptText,
  ShoppingBasket,
  UserRound,
} from "lucide-react";
import { TautanMenu } from "@/components/layout/tautan-menu";

const menu = [
  { href: "/", label: "Beranda", Ikon: House },
  { href: "/menu", label: "Menu", Ikon: NotebookText },
  { href: "/keranjang", label: "Keranjang", Ikon: ShoppingBasket },
  { href: "/pesanan", label: "Pesanan", Ikon: ReceiptText },
  { href: "/profil", label: "Akun", Ikon: UserRound },
];

// Nav bawah untuk HP dan tablet, seperti aplikasi pesan antar makanan.
export function NavBawah({ jumlahKeranjang }) {
  return (
    <nav
      aria-label="Menu bawah"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card lg:hidden"
    >
      <div className="mx-auto grid max-w-3xl grid-cols-5 gap-1 p-2">
        {menu.map(({ href, label, Ikon }) => (
          <TautanMenu
            key={href}
            href={href}
            className="relative flex flex-col items-center gap-1 rounded-xl py-1.5 text-[11px] font-medium text-muted-foreground"
          >
            <Ikon size={20} strokeWidth={1.75} aria-hidden />
            {label}
            {href === "/keranjang" && jumlahKeranjang > 0 && (
              <span
                key={jumlahKeranjang}
                className="letup absolute top-0 right-1/4 min-w-5 rounded-full bg-primary px-1 text-center text-[10px] leading-5 text-primary-foreground"
              >
                {jumlahKeranjang}
              </span>
            )}
          </TautanMenu>
        ))}
      </div>
    </nav>
  );
}