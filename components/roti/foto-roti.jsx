import Image from "next/image";
import { Croissant } from "lucide-react";
import { cn } from "@/lib/utils";
// Foto roti, atau gambar pengganti jika belum ada foto. Ukuran diatur lewat className.
export function FotoRoti({ roti, sizes, className, priority }) {
 return (
 <div className={cn("relative overflow-hidden bg-secondary", className)}>
 {roti.fotoUrl ? (
 <Image src={roti.fotoUrl} alt={`Foto ${roti.nama}`} fill sizes={sizes} preload={priority}
className="object-cover" />
 ) : (
 <Croissant aria-hidden strokeWidth={1.25} className="absolute inset-0 m-auto size-1/3 textprimary/40" />
 )}
 </div>
 );
}
