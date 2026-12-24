import { z } from "zod";
const teks = (nama, maks) =>
  z
    .string({ error: `${nama} wajib diisi` })
    .trim()
    .min(1, `${nama} wajib diisi`)
    .max(
      maks,
      `${nama} 
maksimal ${maks} karakter`,
    );
// POST /api/alamat
export const skemaAlamat = z.object({
  label: teks("Label", 30),
  penerima: teks("Penerima", 60),
  noHp: teks("Nomor HP", 20).regex(/^\+?[0-9 -]{9,}$/, "Nomor HP tidak valid"),
  provinsi: teks("Provinsi", 60),
  kota: teks("Kota", 60),
  kecamatan: teks("Kecamatan", 60),
  detail: teks("Detail alamat", 200),
});
// PATCH /api/alamat/[id]: boleh sebagian kolom. utama hanya bisa dinyalakan.
export const skemaUbahAlamat = skemaAlamat.partial().extend({
  utama: z.literal(true, { error: "utama hanya bisa diisi true" }).optional(),
});
