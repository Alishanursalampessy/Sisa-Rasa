import "dotenv/config";
import { prisma } from "../lib/prisma.js";
import { seedAkun } from "./seed/akun.js"; 
import { seedKatalog } from "./seed/katalog.js"; 
import { seedPesanan } from "./seed/pesanan.js";
// Setiap anggota punya file seed sendiri. Semua aman dijalankan berulang.
async function main() {
  await seedAkun(); 
  await seedKatalog(); 
  await seedPesanan();
  await seedKatalog();
}
main()
  .then(() => console.log("Seed selesai"))
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
    28;
  })
  .finally(() => prisma.$disconnect());
