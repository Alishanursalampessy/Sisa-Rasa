import { gagal } from "@/lib/api";
import { tanyaGemini } from "@/lib/gemini";
import { prisma } from "@/lib/prisma";
import { ambilMenu } from "@/lib/produk";
import { requireUser } from "@/lib/session";

export async function POST() {
  const { user, error } = await requireUser();
  if (error) return error;

  try {
    const menu = (await ambilMenu()).filter((r) => r.stok > 0);
    if (menu.length === 0) return Response.json({ data: [] });

    const riwayat = await prisma.itemPesanan.findMany({
      where: { pesanan: { userId: user.id } },
      select: { produkId: true, jumlah: true },
      take: 50,
    });

    const instruksi = `Kamu asisten toko roti. Pilih maksimal 3 roti dari daftar untuk pembeli, berdasarkan riwayat belanjanya. Kalau riwayat kosong, pilih yang cocok untuk pembeli baru. Balas hanya JSON array: [{"id": "...", "alasan": "..."}]. Alasan singkat dalam bahasa Indonesia.`;

    const pertanyaan = JSON.stringify({
      daftarRoti: menu.map((r) => ({ id: r.id, nama: r.nama })),
      riwayat,
    });

    const pilihan = await tanyaGemini(instruksi, pertanyaan);

    const data = pilihan
      .map((p) => ({
        roti: menu.find((r) => String(r.id) === String(p.id)),
        alasan: p.alasan,
      }))
      .filter((p) => p.roti);

    return Response.json({ data });
  } catch (e) {
    console.error(e);
    return gagal("Rekomendasi sedang tidak tersedia", 502);
  }
}