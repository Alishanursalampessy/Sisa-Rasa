// Tarif tetap per kota, dalam rupiah. Kota yang tidak ada di sini belum bisa diantar.
const TARIF = {
  "Kota Bandung": 10000,
  "Kota Cimahi": 12000,
  "Kabupaten Bandung": 15000,
  "Kabupaten Bandung Barat": 15000,
};

export const hitungOngkir = (kota) => TARIF[kota] ?? null;
