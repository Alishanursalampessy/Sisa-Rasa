// Kerangka abu-abu yang tampil selama data dimuat.
export function Memuat() {
 return (
 <main role="status" aria-label="Memuat" className="wadah flex flex-1 flex-col gap-5 py-8">
 <div className="h-12 w-60 animate-pulse rounded-xl bg-secondary" />
 <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
 {[1, 2, 3].map((i) => (
 <div key={i} className="h-64 animate-pulse rounded-2xl bg-secondary" />
 ))}
 </div>
 </main>
 );
}
