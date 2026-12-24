// Satu-satunya tempat menghitung harga promo. 
const ZONA = "Asia/Jakarta"; 
 
// Jam sekarang di WIB, dihitung sebagai menit sejak tengah malam. 
export function menitWIB(waktu = new Date()) { 
  const [jam, menit] = new Intl.DateTimeFormat("en-GB", { 
    timeZone: ZONA, 
    hour: "2-digit", 
    minute: "2-digit", 
    hourCycle: "h23", 
  }) 
    .format(waktu) 
    .split(":") 
    .map(Number); 
  return jam * 60 + menit; 
} 
 
export function keMenit(hhmm) { 
  const [jam, menit] = hhmm.split(":").map(Number); 
  return jam * 60 + menit; 
} 
 
// "06:00" menjadi "06.00", sesuai cara menulis jam di Indonesia. 
export const jamTampil = (hhmm) => hhmm.replace(":", "."); 
 
// jamMulai termasuk, jamSelesai tidak: 08.59 masih promo, 09.00 sudah normal. 
export function dalamJamPromo(promo, waktu = new Date()) { 
  const sekarang = menitWIB(waktu); 
  return sekarang >= keMenit(promo.jamMulai) && sekarang < keMenit(promo.jamSelesai); 
} 
 
export function promoBerlaku(promo, waktu = new Date()) { 
  return Boolean(promo?.aktif) && dalamJamPromo(promo, waktu); 
} 
 
// Waktu promo berakhir hari ini, untuk hitung mundur di browser. 
export function berakhirPada(promo, waktu = new Date()) { 
  const awalMenit = Math.floor(waktu.getTime() / 60000) * 60000; 
  return new Date(awalMenit + (keMenit(promo.jamSelesai) - menitWIB(waktu)) * 60000); 
} 
 
// Sisa waktu promo dalam milidetik menurut jam server. Jam di HP pembeli bisa salah. 
export const sisaPromo = (promo, waktu = new Date()) => 
  Math.max(0, berakhirPada(promo, waktu) - waktu); 
 
export const ikutPromo = (produk, promo) => 
  Boolean(promo?.produk.some((p) => p.produkId === produk.id)); 
 
export function hitungHarga(produk, promo, waktu = new Date()) { 
  if (!ikutPromo(produk, promo) || !promoBerlaku(promo, waktu)) { 
    return { harga: produk.harga, diskon: 0, promo: false }; 
29 
  } 
  const diskon = Math.round((produk.harga * promo.persenDiskon) / 100); 
  return { harga: produk.harga - diskon, diskon, promo: true }; 
} 
 
// Tambahkan hargaPromo dan sedangPromo ke data roti. Di luar jam promo hargaPromo = harga. 
export function tempelHarga(produk, promo, waktu = new Date()) { 
  const hasil = hitungHarga(produk, promo, waktu); 
  return { 
    ...produk, 
    hargaPromo: hasil.harga, 
    sedangPromo: hasil.promo, 
    persenPromo: hasil.promo ? promo.persenDiskon : 0, 
  }; 
} 