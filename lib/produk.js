import { prisma } from "@/lib/prisma";
import { tempelHarga } from "@/lib/promo";
import { ambilPromo } from "@/lib/promo-db";
const terbit = { status: "TERBIT" };
// Roti yang paling sering dipesan, untuk beranda.
export async function ambilFavorit(jumlah = 3) {
    const [promo, roti] = await Promise.all([
        ambilPromo(),
        prisma.produk.findMany({
            where: terbit,
            orderBy: [{ dipesan: { _count: "desc" } }, { fotoUrl: { sort: "asc", nulls: "last" } }, {
                id: "asc"
            }],
            take: jumlah,
            include: { kategori: true },
        }),
    ]);
    return roti.map((r) => tempelHarga(r, promo));
}
// Semua roti TERBIT, bisa disaring nama (cari), slug kategori, dan promo=pagi.
export async function ambilMenu({ cari = "", kategori = "", promo: saringPromo = "" } = {}) {
    const [promo, roti] = await Promise.all([
        ambilPromo(),
        prisma.produk.findMany({
            where: {
                ...terbit,
                ...(cari && { nama: { contains: cari, mode: "insensitive" } }),
                ...(kategori && { kategori: { slug: kategori } }),
                ...(saringPromo === "pagi" && { promo: { some: {} } }),
            },
            orderBy: { nama: "asc" },
            include: { kategori: true },
        }),
    ]);
    return roti.map((r) => tempelHarga(r, promo));
}
export const ambilKategori = () => prisma.kategori.findMany({ orderBy: { id: "asc" } });
40
// Satu roti TERBIT untuk halaman detail, atau null jika tidak ada.
export async function ambilRoti(slug) {
    const [promo, roti] = await Promise.all([
        ambilPromo(),
        prisma.produk.findFirst({ where: { slug, ...terbit }, include: { kategori: true } }),
    ]);
    return roti && tempelHarga(roti, promo);
}