// "KOTA BANDUNG" menjadi "Kota Bandung". Singkatan DKI dan DI tetap huruf besar.
const rapikan = (nama) =>
  nama
    .toLowerCase()
    .replace(
      /(^|[\s(/-])([a-z])/g,
      (cocok, depan, huruf) => depan + huruf.toUpperCase(),
    )
    .replace(/^(Dki|Di) /, (awal) => awal.toUpperCase());
// API Wilayah Indonesia (emsifa), tanpa kunci. Datanya jarang berubah, jadi disimpan sehari.
async function ambil(jalur) {
  const res = await fetch(`${process.env.WILAYAH_API_URL}/${jalur}.json`, {
    next: { revalidate: 86400 },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`API wilayah gagal (${res.status})`);
  return (await res.json()).map(({ id, name }) => ({
    id,
    nama: rapikan(name),
  }));
}
// Id dari alamat halaman harus angka, supaya tidak bisa dipakai membuka jalur lain.
const angka = (id) => /^\d+$/.test(id ?? "");
export const ambilProvinsi = () => ambil("provinces");
export const ambilKota = (provinsiId) =>
  angka(provinsiId) ? ambil(`regencies/${provinsiId}`) : [];
export const ambilKecamatan = (kotaId) =>
  angka(kotaId) ? ambil(`districts/${kotaId}`) : [];
