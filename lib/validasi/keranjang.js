import { z } from "zod";

const jumlah = z
.number({ error: "Jumlah harus berupa angka" })
.int("Jumlah harus bilangan bulat")
.min(1, "Jumlah minimal 1")
.max(99, "Jumlah maksimal 99");
// POST /api/keranjang
export const skemaTambah = z.object({
produkId: z.int({ error: "produkId harus berupa angka" }).positive("produkId harus berupa angka"), 
jumlah: jumlah.default(1),
});

// PATCH /api/keranjang/[produkId]
export const skemaJumlah = z.object({ jumlah });
