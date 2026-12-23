// Pembantu untuk semua route handler.
export const gagal = (pesan, status = 400) =>
  Response.json({ error: pesan }, { status });

// Id dari alamat harus bilangan bulat positif. Selain itu null (dibalas 404).
export function parseId(teks) {
  const id = Number(teks);
  return Number.isInteger(id) && id > 0 && id <= 2147483647 ? id : null;
}

// "Croissant Butter" menjadi "croissant-butter".
export const slugify = (teks) =>
  teks
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Baca body JSON lalu cek dengan skema zod. Pesan kesalahan pertama dibalas 400.
export async function validasi(skema, request) {
  const body = await request.json().catch(() => null);
  const hasil = skema.safeParse(body ?? {});
  if (!hasil.success) return { error: gagal(hasil.error.issues[0].message) };
  return { data: hasil.data };
}

// Ubah error Prisma yang umum menjadi balasan yang jelas.
export function errorPrisma(e) {
  if (e.code === "P2002") return gagal("Nama itu sudah dipakai");
  if (e.code === "P2025") return gagal("Data tidak ditemukan", 404);
  if (e.code === "P2003") return gagal("Data yang dipilih tidak ada");
  throw e;
}
