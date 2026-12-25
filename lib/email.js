import { formatRupiah } from "@/lib/format";
import { LABEL, LABEL_METODE } from "@/lib/status";

// Tanpa RESEND_API_KEY email dilewati. Kegagalan hanya dicatat, tidak membatalkan pesanan.
async function kirimEmail({ to, subject, text }) {
  if (!process.env.RESEND_API_KEY) return;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || "Sisarasa <onboarding@resend.dev>",
        to,
        subject,
        text,
      }),
    });
    if (!res.ok)
      console.error(`Resend menolak email (${res.status}):`, await res.text());
  } catch (e) {
    console.error("Email gagal dikirim", e);
  }
}

const tautan = (pesanan) =>
  `${process.env.BETTER_AUTH_URL}/pesanan/${pesanan.kode}`;

// pesanan harus menyertakan item beserta produknya.
export function emailPesananBaru(user, pesanan) {
  const baris = pesanan.item.map(
    (i) => `- ${i.jumlah} x ${i.produk.nama}: 
${formatRupiah(i.hargaSatuan * i.jumlah)}`,
  );
  if (pesanan.ongkir > 0)
    baris.push(`- Ongkir: ${formatRupiah(pesanan.ongkir)}`);
  return kirimEmail({
    to: user.email,
    subject: `Pesanan ${pesanan.kode} sudah kami terima`,
    text: [
      `Halo ${user.name},`,
      `Terima kasih sudah pesan di Sisarasa.\n\n${baris.join("\n")}\nTotal: 
${formatRupiah(pesanan.total)}`,
      `Cara menerima: ${LABEL_METODE[pesanan.metode]}\nLacak pesanan: ${tautan(pesanan)}`,
    ].join("\n\n"),
  });
}

export function emailStatus(user, pesanan) {
  return kirimEmail({
    to: user.email,
    subject: `Pesanan ${pesanan.kode}: ${LABEL[pesanan.status]}`,
    text: `Halo ${user.name},\n\nStatus pesanan ${pesanan.kode} sekarang: 
${LABEL[pesanan.status]}.\nLihat detail: ${tautan(pesanan)}`,
  });
}
