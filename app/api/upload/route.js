import { gagal } from "@/lib/api"; 
import { requireAdmin } from "@/lib/session"; 
import { simpanFoto, urlFoto } from "@/lib/storage"; 
 
const MAKS = 2 * 1024 * 1024; 
const TIPE = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" }; 
 
// POST /api/upload: simpan satu foto roti (admin). Kirim sebagai form-data dengan kolom "foto". 
export async function POST(request) { 
  const { error } = await requireAdmin(); 
  if (error) return error; 
  const foto = (await request.formData().catch(() => null))?.get("foto"); 
  if (!(foto instanceof File) || foto.size === 0) return gagal("Pilih foto dulu"); 
  if (!Object.hasOwn(TIPE, foto.type)) return gagal("Foto harus JPG, PNG, atau WebP"); 
  if (foto.size > MAKS) return gagal("Ukuran foto maksimal 2 MB"); 
  try { 
    const fotoPath = await simpanFoto(foto, TIPE[foto.type]); 
    return Response.json({ data: { fotoPath, fotoUrl: urlFoto(fotoPath) } }, { status: 201 }); 
  } catch (e) { 
    console.error(e); 
    return gagal("Foto gagal disimpan, coba lagi", 500); 
  } 
}