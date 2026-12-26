import { z } from "zod"; 
 
// POST /api/produk. status tidak wajib, database mengisinya dengan DRAFT. 
export const skemaProduk = z.object({ 
  nama: z 
    .string({ error: "Nama roti wajib diisi" }) 
    .trim() 
    .min(1, "Nama roti wajib diisi") 
    .max(80, "Nama roti maksimal 80 karakter") 
    .regex(/[a-z0-9]/i, "Nama roti harus berisi huruf atau angka"), 
  deskripsi: z 
    .string({ error: "Deskripsi wajib diisi" }) 
    .trim() 
    .min(1, "Deskripsi wajib diisi") 
    .max(500, "Deskripsi maksimal 500 karakter"), 
  harga: z 
    .int({ error: "Harga harus berupa angka bulat" }) 
    .positive("Harga harus lebih dari 0") 
    .max(10_000_000, "Harga maksimal Rp10.000.000"), 
  stok: z.int({ error: "Stok harus berupa angka bulat" }).min(0, "Stok tidak boleh minus").max(10_000, "Stok maksimal 10.000"), 
  kategoriId: z.int({ error: "Kategori wajib dipilih" }).positive("Kategori wajib dipilih"), 
  status: z.enum(["DRAFT", "TERBIT"], { error: "Status harus DRAFT atau TERBIT" }).optional(), 
  // Nama file dari /api/upload. 
  fotoPath: z.string().regex(/^[0-9a-f-]{36}\.(jpg|png|webp)$/, "Foto tidak valid").optional(), }); 
 
// PATCH /api/produk/[id]: boleh sebagian kolom. 
export const skemaUbahProduk = skemaProduk.partial(); 