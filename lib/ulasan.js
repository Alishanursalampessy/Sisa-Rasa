import { prisma } from "@/lib/prisma";
// Ulasan satu roti (50 terbaru) beserta rata-rata rating dan jumlah semuanya.
export async function ambilUlasan(produkId) {
    const [ulasan, ringkasan] = await Promise.all([
        prisma.ulasan.findMany({
            where: { produkId },
            orderBy: { createdAt: "desc" },
            take: 50,
            include: { user: { select: { name: true } } },
        }),
        prisma.ulasan.aggregate({ where: { produkId }, _avg: { rating: true }, _count: true }),
    ]);
    return { ulasan, rataRata: ringkasan._avg.rating, jumlah: ringkasan._count };
}
// true jika user punya pesanan SELESAI yang berisi roti ini.
export async function pernahMembeli(userId, produkId) {
    const item = await prisma.itemPesanan.findFirst({
        where: {
            produkId,
            pesanan: {
                userId,
                status: "SELESAI"
            }
        }
    });
    return Boolean(item);
}