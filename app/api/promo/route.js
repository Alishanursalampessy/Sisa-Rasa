import { berakhirPada, promoBerlaku } from "@/lib/promo"; 
import { ambilPromo } from "@/lib/promo-db"; 
 
// GET /api/promo: Promo Roti Pagi dan statusnya saat ini (publik). 
export async function GET() { 
  const promo = await ambilPromo(); 
  const sedangBerlaku = promoBerlaku(promo); 
  return Response.json({ data: promo && { ...promo, sedangBerlaku, berakhirPada: sedangBerlaku ? 
berakhirPada(promo) : null } }); 
} 