import { after } from "next/server"; 
import { z } from "zod"; 
import { gagal, parseId, validasi } from "@/lib/api"; 
import { emailStatus } from "@/lib/email";
import { PesananGagal, ubahStatus } from "@/lib/pesanan"; 
import { prisma } from "@/lib/prisma"; 
import { requireUser } from "@/lib/session"; 
import { bolehBatal, LABEL, statusBerikutnya } from "@/lib/status"; 
 
const skemaStatus = z.object({ status: z.enum(Object.keys(LABEL), { error: "Status tidak dikenal" }) 
}); 
 
// Pesanan hanya bisa dibuka pemiliknya dan admin. 
async function pesananMilik(params) { 
  const { user, error } = await requireUser(); 
  if (error) return { error }; 
  const id = parseId((await params).id); 
  const pesanan = id && (await prisma.pesanan.findUnique({ where: { id }, include: { item: { include: 
{ produk: true } } } })); 
  if (!pesanan) return { error: gagal("Pesanan tidak ditemukan", 404) }; 
  const admin = user.role === "admin"; 
  if (!admin && pesanan.userId !== user.id) return { error: gagal("Ini bukan pesananmu", 403) }; 
  return { pesanan, admin }; 
} 
 
// GET /api/pesanan/[id] 
export async function GET(request, { params }) { 
  const { pesanan, error } = await pesananMilik(params); 
  return error ?? Response.json({ data: pesanan }); 
} 
 
// PATCH /api/pesanan/[id]: admin memajukan status, pemilik hanya boleh membatalkan. 
export async function PATCH(request, { params }) { 
  const { pesanan, admin, error } = await pesananMilik(params); 
  if (error) return error; 
  const hasil = await validasi(skemaStatus, request); 
  if (hasil.error) return hasil.error; 
  const { status } = hasil.data; 
 
  if (status === "DIBATALKAN") { 
    if (!bolehBatal(pesanan.status, admin)) return gagal(`Pesanan yang sudah 
${LABEL[pesanan.status].toLowerCase()} tidak bisa dibatalkan`); 
  } else { 
    if (!admin) return gagal("Hanya admin yang boleh mengubah status", 403); 
    if (status !== statusBerikutnya(pesanan)) return gagal(`Status tidak bisa berubah dari 
${LABEL[pesanan.status]} ke ${LABEL[status]}`); 
  } 
 
  try { 
    const { user, ...data } = await ubahStatus(pesanan, status); 
    after(() => emailStatus(user, data));
    return Response.json({ data: { ...data, pembeli: user.name } }); 
  } catch (e) { 
    if (e instanceof PesananGagal) return gagal(e.message); 
    throw e; 
  } 
} 