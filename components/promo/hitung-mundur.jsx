"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
// 5076000 milidetik menjadi "01:24:36"
function tampil(ms) {
 const detik = Math.ceil(ms / 1000);
 return [detik / 3600, (detik / 60) % 60, detik % 60].map((n) => String(Math.floor(n)).padStart(2,
"0")).join(":");
}
export function HitungMundur({ sisa }) {
 const router = useRouter();
 const [ms, setMs] = useState(sisa);
 useEffect(() => {
 const akhir = performance.now() + sisa;
 const jam = setInterval(() => {
 const baru = Math.max(0, akhir - performance.now());
 setMs(baru);
 if (baru === 0) {
 clearInterval(jam);
 router.refresh();
 }
 }, 1000);
 return () => clearInterval(jam);
 }, [sisa, router]);
 return <span className="text-2xl font-semibold text-butter tabular-nums">{tampil(ms)}</span>;
}