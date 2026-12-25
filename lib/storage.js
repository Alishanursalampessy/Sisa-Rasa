const BUCKET = "foto-roti"; 
 
const alamat = (jalur) => `${process.env.SUPABASE_URL}/storage/v1/object/${jalur}`; 
 
// Secret key baru (sb_secret_...) cukup di header apikey. 
// Kunci lama service_role berbentuk JWT (eyJ...) dan juga perlu Authorization. 
function kunci() { 
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY; 
  return { apikey: key, ...(key?.startsWith("eyJ") && { Authorization: `Bearer ${key}` }) }; 
} 
 
export const urlFoto = (path) => alamat(`public/${BUCKET}/${path}`); 
 
export async function simpanFoto(file, akhiran) { 
  const path = `${crypto.randomUUID()}.${akhiran}`; 
  const res = await fetch(alamat(`${BUCKET}/${path}`), { 
    method: "POST", 
    headers: { ...kunci(), "Content-Type": file.type }, 
    body: await file.arrayBuffer(), 
  }); 
  if (!res.ok) throw new Error(`Supabase Storage menolak foto (${res.status})`); 
  return path; 
} 
 
// Gagal menghapus foto tidak membatalkan perubahan roti, cukup dicatat di log. 
export async function hapusFoto(path) { 
  if (!path) return; 
  try { 
    const res = await fetch(alamat(`${BUCKET}/${path}`), { method: "DELETE", headers: kunci() }); 
    if (!res.ok) console.error(`Foto ${path} gagal dihapus (${res.status})`); 
  } catch (e) { 
    console.error(`Foto ${path} gagal dihapus`, e); 
  } 
} 
