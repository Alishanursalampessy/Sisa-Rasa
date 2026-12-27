import { slugify } from "../../lib/api.js";
import { prisma } from "../../lib/prisma.js";

// [nama, kategori, harga, stok, deskripsi, ikut promo]
const ROTI = [
  ["Roti Tawar Gandum", "Roti Tawar", 32000, 16, "Roti tawar gandum utuh yang lembut dan mengenyangkan.", true],
  ["Roti Tawar Susu", "Roti Tawar", 28000, 20, "Roti tawar putih dengan susu segar, cocok untuk bekal."],
  ["Roti Sobek Cokelat", "Roti Manis", 32000, 24, "Roti sobek empuk berisi cokelat leleh.", true],
  ["Cinnamon Roll", "Roti Manis", 22000, 18, "Gulungan kayu manis dengan lapisan gula tipis.", true],
  ["Roti Srikaya", "Roti Manis", 14000, 20, "Roti lembut dengan isian srikaya pandan."],
  ["Roti Keju", "Roti Gurih", 16000, 22, "Roti gurih dengan taburan keju yang dipanggang.", true],
  ["Roti Abon", "Roti Gurih", 17000, 20, "Roti lembut bertabur abon sapi."],
  ["Baguette", "Roti Gurih", 28000, 0, "Baguette berkulit renyah dengan isi yang ringan."],
  ["Croissant Butter", "Pastry", 24000, 18, "Renyah di luar, berlapis lembut di dalam. Dipanggang pagi ini dengan butter.", true],
  ["Pain au Chocolat", "Pastry", 27000, 14, "Pastry berlapis dengan dua batang cokelat hitam."],
  ["Danish Buah", "Pastry", 26000, 10, "Pastry renyah dengan krim vanila dan buah segar."],
  ["Donat Gula", "Donat", 12000, 32, "Donat empuk bertabur gula halus.", true],
  ["Bomboloni", "Donat", 15000, 24, "Donat Italia berisi krim vanila."],
  ["Kukis Cokelat", "Kue", 18000, 25, "Kukis renyah dengan potongan cokelat hitam."],
  ["Bolu Pisang", "Kue", 35000, 8, "Bolu lembut dari pisang matang."],
  ["Brownies Panggang", "Kue", 38000, 9, "Brownies padat dengan kulit tipis yang renyah."],
];

const BERFOTO = [
  "roti-tawar-gandum", "roti-tawar-susu", "roti-sobek-cokelat", "cinnamon-roll",
  "roti-srikaya", "roti-keju", "roti-abon", "baguette",
  "croissant-butter", "pain-au-chocolat", "danish-buah", "donat-gula",
  "bomboloni", "kukis-cokelat", "bolu-pisang", "brownies-panggang",
];

export async function seedKatalog() {
  const promo =
    (await prisma.promo.findFirst()) ??
    (await prisma.promo.create({ data: { nama: "Promo Roti Pagi", persenDiskon: 20 } }));

  for (const [nama, kategori, harga, stok, deskripsi, ikut] of ROTI) {
    const slug = slugify(nama);

    // Update kosong: menjalankan seed lagi tidak menimpa perubahan dari dashboard.
    const produk = await prisma.produk.upsert({
      where: { slug },
      update: {},
      create: {
        nama,
        slug,
        harga,
        stok,
        deskripsi,
        status: "TERBIT",
        fotoUrl: BERFOTO.includes(slug) ? `/foto/${slug}.jpg` : null,
        promo: ikut ? { create: { promoId: promo.id } } : undefined,
        kategori: {
          connectOrCreate: {
            where: { nama: kategori },
            create: { nama: kategori, slug: slugify(kategori) },
          },
        },
      },
    });

    console.log("Roti:", produk.nama);
  }
} 