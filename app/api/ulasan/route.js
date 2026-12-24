import { gagal, parseId, validasi } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { ambilUlasan, pernahMembeli } from "@/lib/ulasan";
import { skemaUlasan } from "@/lib/validasi/ulasan";

// GET /api/ulasan?produkId=: ulasan satu roti (publik).
export async function GET(request) {
    const produkId = parseId(new URL(request.url).searchParams.get("produkId"));
    if (!produkId) return gagal("produkId wajib diisi");
    return Response.json({ data: await ambilUlasan(produkId) });
}

// POST /api/ulasan: satu ulasan per roti, hanya setelah pesanan selesai.
export async function POST(request) {
    const { user, error } = await requireUser();
    if (error) return error;

    const hasil = await validasi(skemaUlasan, request);
    if (hasil.error) return hasil.error;

    const { produkId } = hasil.data;
    if (!(await prisma.produk.findUnique({ where: { id: produkId } }))) {
        return gagal("Roti tidak ditemukan", 404);
    }

    if (!(await pernahMembeli(user.id, produkId))) {
        return gagal("Kamu bisa mengulas setelah pesanan roti ini selesai", 403);
    }

    try {
        const data = await prisma.ulasan.create({
            data: { ...hasil.data, userId: user.id },
        });
        return Response.json({ data }, { status: 201 });
    } catch (e) {
        if (e.code === "P2002") {
            return gagal("Kamu sudah pernah mengulas roti ini");
        }
        throw e;
    }
}