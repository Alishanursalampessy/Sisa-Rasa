import { auth } from "../../lib/auth.js";
import { prisma } from "../../lib/prisma.js";

// Akun khusus demo, bukan kata sandi pribadi.
const AKUN = [
  {
    name: "Admin Sisarasa",
    email: "admin@demo.id",
    password: "AdminDemo123",
    role: "admin",
  },
  {
    name: "Alisha Salampessy",
    email: "pembeli@gmail.com",
    password: "PembeliDemo123",
    role: "pembeli",
  },
  {
    name: "Naila Zalfa",
    email: "naila@gmail.com",
    password: "PembeliDemo123",
    role: "pembeli",
  },
];

const ALAMAT = [
  {
    label: "Rumah",
    detail: "Jl. Cihapit No. 12",
    kecamatan: "Bandung Wetan",
    kota: "Kota Bandung",
    utama: true,
  },
  {
    label: "Kos",
    detail: "Jl. Dipatiukur No. 40",
    kecamatan: "Coblong",
    kota: "Kota Bandung",
    utama: false,
  },
  {
    label: "Kantor",
    detail: "Jl. Raya Cibabat No. 8",
    kecamatan: "Cimahi Utara",
    kota: "Kota Cimahi",
    utama: false,
  },
];

export async function seedAkun() {
  for (const { role, ...akun } of AKUN) {
    const ada = await prisma.user.findUnique({
      where: { email: akun.email },
    });

    if (!ada) {
      await auth.api.signUpEmail({ body: akun });
    }

    await prisma.user.update({
      where: { email: akun.email },
      data: { role },
    });
  }

  const alisha = await prisma.user.findUnique({
    where: { email: "pembeli@gmail.com" },
  });

  if (alisha) {
    const jumlahAlamat = await prisma.alamat.count({
      where: { userId: alisha.id },
    });

    if (jumlahAlamat === 0) {
      await prisma.alamat.createMany({
        data: ALAMAT.map((alamat) => ({
          ...alamat,
          userId: alisha.id,
          penerima: "Alisha Salampessy",
          noHp: "081234567890",
          provinsi: "Jawa Barat",
        })),
      });
    }
  }

  console.log("Akun demo:", AKUN.map((akun) => akun.email).join(", "));
}
