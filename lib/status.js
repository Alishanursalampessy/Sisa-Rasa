// Urutan status untuk setiap cara menerima. 
export const ALUR = { 
  DIANTAR: ["DIBUAT", "DIPROSES", "DIKIRIM", "SELESAI"], 
  AMBIL_DI_TOKO: ["DIBUAT", "DIPROSES", "SIAP_DIAMBIL", "SELESAI"], 
}; 
 
export const LABEL = { 
  DIBUAT: "Dibuat", 
  DIPROSES: "Diproses", 
  DIKIRIM: "Dikirim", 
  SIAP_DIAMBIL: "Siap diambil", 
  SELESAI: "Selesai", 
  DIBATALKAN: "Dibatalkan", 
}; 
 
export const LABEL_METODE = { DIANTAR: "Diantar", AMBIL_DI_TOKO: "Ambil di toko" }; 
 
// Status sesudah ini, atau undefined jika sudah selesai atau dibatalkan. 
export function statusBerikutnya({ metode, status }) { 
  const alur = ALUR[metode]; 
  return alur.includes(status) ? alur[alur.indexOf(status) + 1] : undefined; 
} 
 
export const bolehBatal = (status, admin) => status === "DIBUAT" || (admin && status === "DIPROSES");