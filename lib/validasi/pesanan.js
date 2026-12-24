import { z } from "zod";

// POST /api/pesanan. Tidak ada kolom harga: harga selalu dihitung server.
// totalTampil hanya dibandingkan, untuk tahu apakah harga di layar pembeli sudah basi.
export const skemaPesanan = z.object({
  metode: z.enum(["DIANTAR", "AMBIL_DI_TOKO"], {
    error: "Pilih diantar atau ambil di toko",
  }),
  alamatId: z
    .int({ error: "Alamat tidak valid" })
    .positive("Alamat tidak valid")
    .optional(),
  catatan: z
    .string()
    .trim()
    .max(200, "Catatan maksimal 200 karakter")
    .optional(),
  totalTampil: z.int({ error: "totalTampil harus berupa angka" }).optional(),
});
