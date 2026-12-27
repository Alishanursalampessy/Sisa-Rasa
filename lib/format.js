const ZONA = "Asia/Jakarta";

// 24000 menjadi "Rp24.000"
export const formatRupiah = (angka) => `Rp${angka.toLocaleString("id-ID")}`;

// "18 Des 2026, 07.35 WIB"
export const formatWaktu = (waktu) =>
  `${new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: ZONA,
  }).format(waktu)} WIB`;

// Tanggal WIB berbentuk "2026-12-18", untuk kode pesanan dan laporan.
export const tanggalWIB = (waktu = new Date()) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: ZONA }).format(waktu);

// Awal hari WIB sebagai Date. WIB selalu UTC+7.
export const awalHariWIB = (tanggal = tanggalWIB()) =>
  new Date(`${tanggal}T00:00:00+07:00`);

// "2026-12-18" menjadi "Jum, 18 Des 2026" 
export const formatTanggal = (tanggal) => 
  new Intl.DateTimeFormat("id-ID", { weekday: "short", day: "numeric", month: "short", year: 
"numeric", timeZone: ZONA }).format( 
    awalHariWIB(tanggal), 
  );
