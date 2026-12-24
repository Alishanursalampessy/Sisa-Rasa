"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
// Tautan yang tahu apakah halamannya sedang dibuka.
export function TautanMenu({
  href,
  className,
  kelasAktif = "bg-secondary text-primary",
  children,
}) {
  const pathname = usePathname();
  const aktif =
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      aria-current={aktif ? "page" : undefined}
      className={cn(className, aktif && kelasAktif)}
    >
      {children}
    </Link>
  );
}
