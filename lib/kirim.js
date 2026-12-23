// Dipakai Client Component untuk mengirim JSON ke API kita.
// Hasilnya { data } jika berhasil, atau { error } berisi pesan untuk ditampilkan.
export async function kirimJson(url, method, body) {
  try {
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: body && JSON.stringify(body),
    });

    const json = await res.json();
    return res.ok ? { data: json.data } : { error: json.error };
  } catch {
    return { error: "Server tidak bisa dihubungi, coba lagi" };
  }
} 