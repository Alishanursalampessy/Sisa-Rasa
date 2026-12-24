"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const menu = [
  ["/dashboard", "Ringkasan"],
  ["/dashboard/produk", "Kelola roti"],
  ["/dashboard/kategori", "Kategori"],
  ["/dashboard/promo", "Promo Roti Pagi"],
  ["/dashboard/pesanan", "Pesanan"],
  ["/dashboard/laporan", "Laporan"],
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="flex shrink-0 flex-col gap-4 bg-kopi p-4 text-primary-foreground lg:sticky lg:top-0 lg:h-dvh lg:w-60 lg:p-5"
    >
      <div>
        <Link href="/dashboard" className="font-heading text-2xl font-semibold">
          sisarasa.
        </Link>
        <p className="text-[10px] font-semibold uppercase tracking-wide text-butter">
          Toko roti / Admin
        </p>
      </div>

      <nav aria-label="Menu dashboard" className="flex gap-1 overflow-x-auto lg:flex-col">
        {menu.map(([href, label], i) => {
          const aktif =
            href === "/dashboard" ? pathname === href : pathname.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              aria-current={aktif ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm whitespace-nowrap hover:bg-white/10",
                aktif && "bg-butter font-semibold text-foreground hover:bg-butter",
              )}
            >
              <span aria-hidden className="hidden text-[10px] opacity-70 lg:inline">
                0{i + 1}
              </span>
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="flex gap-4 rounded-xl bg-white/10 p-3 text-sm lg:mt-auto lg:flex-col lg:gap-1">
        <p className="hidden font-semibold lg:block">Panel Sisarasa</p>
        <Link href="/" className="hover:underline">
          Lihat toko →
        </Link>
        <Link href="/profil" className="hover:underline">
          Akun dan keluar →
        </Link>
      </div>
    </aside>
  );
}
