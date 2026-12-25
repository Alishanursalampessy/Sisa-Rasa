import { Document, Page, renderToBuffer, StyleSheet, Text, View } from "@react-pdf/renderer"; 
import { formatRupiah, formatTanggal, formatWaktu } from "@/lib/format"; 
 
const gaya = StyleSheet.create({ 
  halaman: { padding: 40, fontSize: 10, color: "#3a251c" }, 
  judul: { fontSize: 20, fontFamily: "Helvetica-Bold", marginBottom: 6 }, 
  bagian: { marginTop: 18 }, 
  baris: { flexDirection: "row", borderBottomWidth: 1, borderColor: "#e8d8c3", paddingVertical: 5 }, 
  kepala: { fontFamily: "Helvetica-Bold", backgroundColor: "#f3e5d0" }, 
  kiri: { flex: 2, paddingHorizontal: 6 }, 
  kanan: { flex: 1, paddingHorizontal: 6, textAlign: "right" }, 
}); 
 
function Baris({ isi, kepala }) { 
  return ( 
    <View style={kepala ? [gaya.baris, gaya.kepala] : gaya.baris} wrap={false}> 
      {isi.map((teks, i) => ( 
        <Text key={i} style={i === 0 ? gaya.kiri : gaya.kanan}> 
          {teks} 
        </Text> 
      ))} 
    </View> 
  ); 
} 
 
// Laporan penjualan sebagai isi file PDF (Buffer). 
export function buatPdf(periode, laporan) { 
  return renderToBuffer( 
    <Document title="Laporan penjualan Sisarasa" language="id"> 
140 
      <Page size="A4" style={gaya.halaman}> 
        <Text style={gaya.judul}>Laporan penjualan Sisarasa</Text> 
        <Text> 
          {formatTanggal(periode.dari)} sampai {formatTanggal(periode.sampai)} 
        </Text> 
        <View style={gaya.bagian}> 
          <Baris isi={["Pendapatan", formatRupiah(laporan.pendapatan)]} /> 
          <Baris isi={["Transaksi", String(laporan.transaksi)]} /> 
          <Baris isi={["Roti terjual", String(laporan.terjual)]} /> 
          <Baris isi={["Potongan Promo Roti Pagi", formatRupiah(laporan.diskon)]} /> 
        </View> 
        <View style={gaya.bagian}> 
          <Baris kepala isi={["Tanggal", "Pesanan", "Pendapatan"]} /> 
          {laporan.perHari.map((h) => ( 
            <Baris key={h.tanggal} isi={[formatTanggal(h.tanggal), String(h.pesanan), 
formatRupiah(h.pendapatan)]} /> 
          ))} 
        </View> 
        <Text style={gaya.bagian}>Dibuat {formatWaktu(new Date())}. Pesanan yang dibatalkan tidak 
dihitung.</Text> 
      </Page> 
    </Document>, 
  ); 
} 