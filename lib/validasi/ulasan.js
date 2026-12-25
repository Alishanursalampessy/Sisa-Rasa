import { z } from "zod";

const rating = z
    .int({ error: "Rating harus angka 1 sampai 5" })
    .min(1, "Rating harus angka 1 sampai 5")
    .max(5, "Rating harus angka 1 sampai 5");

const isi = z
    .string({ error: "Isi ulasan wajib diisi" })
    .trim()
    .min(1, "Isi ulasan wajib diisi")
    .max(500, "Isi ulasan maksimal 500 karakter");

export const skemaUlasan = z.object({
    produkId: z
        .int({ error: "produkId harus berupa angka" })
        .positive("produkId harus berupa angka"),
    rating,
    isi,
});

export const skemaUbahUlasan = z.object({ rating, isi }).partial();