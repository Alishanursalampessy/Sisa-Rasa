"use client"; 
 
import { useState } from "react"; 
import { useRouter } from "next/navigation"; 
import { kirimJson } from "@/lib/kirim"; 
106 
import { Button } from "@/components/ui/button"; 
import { Modal } from "@/components/ui/modal"; 
import { Pemberitahuan } from "@/components/ui/pemberitahuan"; 
 
// Tombol untuk satu perubahan status. Isi prop konfirmasi untuk meminta persetujuan dulu. 
export function TombolStatus({ id, status, konfirmasi, variant, children }) { 
  const router = useRouter(); 
  const [error, setError] = useState(""); 
  const [buka, setBuka] = useState(false); 
  const [proses, setProses] = useState(false); 
 
  async function ubah() { 
    setProses(true); 
    const hasil = await kirimJson(`/api/pesanan/${id}`, "PATCH", { status }); 
    setProses(false); 
    setBuka(false); 
    setError(hasil.error ?? ""); 
    router.refresh(); 
  } 
 
  return ( 
    <div className="flex flex-col items-start gap-2"> 
      <Button variant={variant} disabled={proses} onClick={konfirmasi ? () => setBuka(true) : ubah}> 
        {proses ? "Menyimpan..." : children} 
      </Button> 
      <Pemberitahuan error={error} /> 
      {konfirmasi && ( 
        <Modal judul={konfirmasi} buka={buka} onTutup={() => setBuka(false)}> 
          <div className="flex gap-2"> 
            <Button variant="destructive" disabled={proses} onClick={ubah}>Ya, lanjutkan</Button> 
            <Button variant="outline" onClick={() => setBuka(false)}>Tidak</Button> 
          </div> 
        </Modal> 
      )} 
    </div> 
  ); 
} 