import { prisma } from "@/lib/prisma";
import { pernahMembeli } from "@/lib/ulasan";
import { FormUlasan } from "@/components/ulasan/form-ulasan";
// Daftar ulasan di detail roti, dan form untuk pembeli yang pesanannya sudah selesai.
export async function BagianUlasan({ produkId, ulasan, user }) {
 const boleh = user && (await pernahMembeli(user.id, produkId));
 const milikku = boleh && (await prisma.ulasan.findUnique({ where: { userId_produkId: { userId:
user.id, produkId } } }));
 return (
 <section className="kartu flex flex-col gap-4">
 <h2 className="font-heading text-xl font-semibold">Ulasan pembeli</h2>
 {boleh && <FormUlasan key={milikku?.id ?? "baru"} produkId={produkId} ulasan={milikku} />}
 {ulasan.length === 0 && <p className="text-sm text-muted-foreground">Belum ada ulasan. Kamu
bisa mengulas setelah pesananmu selesai.</p>}
 <ul className="flex flex-col gap-3 text-sm">
 {ulasan.map((u) => (
 <li key={u.id}>
 <span role="img" aria-label={`${u.rating} dari 5 bintang`} className="mr-2 text-promoteks">
 {"★".repeat(u.rating)}
 {"☆".repeat(5 - u.rating)}
 </span>
 {u.isi} <span className="text-muted-foreground">· {u.user.name}</span>
 </li>
 ))}
 </ul>
 </section>
 );
}