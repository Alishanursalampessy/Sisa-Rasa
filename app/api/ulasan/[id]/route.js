import { gagal, parseId, validasi } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { skemaUbahUlasan } from "@/lib/validasi/ulasan";
// Ambil ulasan dan cek pemiliknya. Balasan error sudah siap dikirim.
async function ulasanMilik(params, { bolehAdmin }) {
    const { user, error } = await requireUser();
    if (error) return { error };
    const id = parseId((await params).id);
    const ulasan = id && (await prisma.ulasan.findUnique({ where: { id } }));
    if (!ulasan) return { error: gagal("Ulasan tidak ditemukan", 404) };
    const boleh = ulasan.userId === user.id || (bolehAdmin && user.role === "admin");
    return boleh ? { ulasan } : { error: gagal("Ini bukan ulasanmu", 403) };
}
// PATCH /api/ulasan/[id]: hanya pemilik.
export async function PATCH(request, { params }) {
    const { ulasan, error } = await ulasanMilik(params, { bolehAdmin: false });
    if (error) return error;
    const hasil = await validasi(skemaUbahUlasan, request);
    if (hasil.error) return hasil.error;
    return Response.json({
        data: await prisma.ulasan.update({
            where: { id: ulasan.id },
            data: hasil.data
        })
    });
}
// DELETE /api/ulasan/[id]: pemilik atau admin.
export async function DELETE(request, { params }) {
    const { ulasan, error } = await ulasanMilik(params, { bolehAdmin: true });
    if (error) return error;
    await prisma.ulasan.delete({ where: { id: ulasan.id } });
    return Response.json({ data: { id: ulasan.id } });
}