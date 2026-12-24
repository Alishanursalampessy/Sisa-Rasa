import { z } from "zod";

const jam = (nama) =>
  z
    .string({ error: `${nama} wajib diisi` })
    .regex(
      /^([01]\d|2[0-3]):[0-5]\d$/,
      `${nama} harus berbentuk JJ:MM, misalnya 06:00`
    );

// PATCH /api/promo/[id]: boleh sebagian kolom. produkIds mengganti seluruh daftar roti.
export const skemaPromo = z
  .object({
    nama: z
      .string({ error: "Nama promo wajib diisi" })
      .trim()
      .min(1, "Nama promo wajib diisi")
      .max(60, "Nama promo maksimal 60 karakter"),
    persenDiskon: z
      .int({ error: "Potongan harus angka 1 sampai 90" })
      .min(1, "Potongan harus angka 1 sampai 90")
      .max(90, "Potongan harus angka 1 sampai 90"),
    jamMulai: jam("Jam mulai"),
    jamSelesai: jam("Jam selesai"),
    aktif: z.boolean({ error: "aktif harus true atau false" }),
    produkIds: z.array(
      z.int({ error: "Roti tidak valid" }).positive("Roti tidak valid"),
      { error: "Daftar roti tidak valid" }
    ),
  })
  .partial();