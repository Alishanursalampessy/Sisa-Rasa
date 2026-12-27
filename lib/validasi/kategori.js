import { z } from "zod"; 
 
// Dipakai di POST dan PATCH /api/kategori. 
export const skemaKategori = z.object({ 
  nama: z 
    .string({ error: "Nama kategori wajib diisi" }) 
    .trim() 
    .min(1, "Nama kategori wajib diisi") 
    .max(50, "Nama kategori maksimal 50 karakter") 
    .regex(/[a-z0-9]/i, "Nama kategori harus berisi huruf atau angka"), 
}); 
