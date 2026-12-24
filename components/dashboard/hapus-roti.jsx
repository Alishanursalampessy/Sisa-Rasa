"use client"; 
 
import { useState } from "react"; 
import { useRouter } from "next/navigation"; 
import { kirimJson } from "@/lib/kirim"; 
import { Button } from "@/components/ui/button"; 
import { Modal } from "@/components/ui/modal"; 
74 
import { Pemberitahuan } from "@/components/ui/pemberitahuan"; 
 
// Tombol hapus dengan modal konfirmasi. 
export function HapusRoti({ id, nama }) { 
  const router = useRouter(); 
  const [buka, setBuka] = useState(false); 
  const [error, setError] = useState(""); 
 
  async function hapus() { 
    const hasil = await kirimJson(`/api/produk/${id}`, "DELETE"); 
    if (hasil.error) return setError(hasil.error); 
    setBuka(false); 
    router.push(`/dashboard/produk?pesan=${encodeURIComponent(`${nama} berhasil dihapus`)}`); 
    router.refresh(); 
  } 
 
  return ( 
    <> 
      <Button variant="destructive" size="sm" onClick={() => setBuka(true)}> 
        Hapus 
      </Button> 
      <Modal judul={`Hapus ${nama}?`} buka={buka} onTutup={() => { setBuka(false); setError(""); }}> 
        <div className="flex flex-col gap-4 text-sm"> 
          <p>Foto, ulasan, dan isi keranjang yang terkait roti ini juga akan dihapus. Tindakan ini 
tidak dapat dibatalkan.</p> 
          <Pemberitahuan error={error} /> 
          <div className="flex gap-2"> 
            <Button variant="destructive" onClick={hapus}>Hapus {nama}</Button> 
            <Button variant="outline" onClick={() => setBuka(false)}>Batal</Button> 
          </div> 
        </div> 
      </Modal> 
    </> 
  ); 
} 