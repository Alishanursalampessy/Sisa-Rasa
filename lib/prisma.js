import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client";

// Path relatif (bukan @/) supaya file ini juga bisa dipakai skrip seed.
const buat = () =>
  new PrismaClient({
    adapter: new PrismaPg({
      connectionString: process.env.DATABASE_URL,
    }),
  });

// Saat npm run dev, file sering dimuat ulang. Simpan satu koneksi di globalThis.
export const prisma = globalThis.prisma ?? buat();

if (process.env.NODE_ENV !== "production") globalThis.prisma = prisma;
