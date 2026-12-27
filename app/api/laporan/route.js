import { gagal } from "@/lib/api"; 
import { ambilLaporan, bacaPeriode } from "@/lib/laporan"; 
import { buatPdf } from "@/lib/laporan-pdf"; 
import { requireAdmin } from "@/lib/session"; 
 
// GET /api/laporan?dari=&sampai=: laporan penjualan sebagai file PDF (admin). 
export async function GET(request) { 
  const { error } = await requireAdmin(); 
  if (error) return error; 
  const params = new URL(request.url).searchParams; 
  const periode = bacaPeriode({ dari: params.get("dari"), sampai: params.get("sampai") }); 
  if (periode.error) return gagal(periode.error); 
  const pdf = await buatPdf(periode, await ambilLaporan(periode)); 
  return new Response(pdf, { 
    headers: { 
      "Content-Type": "application/pdf", 
            "Content-Disposition": `attachment; filename="laporan-sisarasa-${periode.dari}-${periode.sampai}.pdf"`,
    }, 
  }); 
} 