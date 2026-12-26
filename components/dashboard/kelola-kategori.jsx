"use client"; 
 
import { useState } from "react"; 
import { useRouter } from "next/navigation"; 
import { kirimJson } from "@/lib/kirim"; 
import { Button } from "@/components/ui/button"; 
import { Modal } from "@/components/ui/modal"; 
import { Pemberitahuan } from "@/components/ui/pemberitahuan"; 
import { JudulHalaman } from "@/components/dashboard/judul-halaman"; 
 
// modal: null, { aksi: "simpan" } untuk tambah, { aksi: "simpan", k } untuk ubah, { aksi: "hapus", k 

export function KelolaKategori({ kategori }) { 
  const router = useRouter(); 
  const [cari, setCari] = useState(""); 
  const [modal, setModal] = useState(null); 
  const [error, setError] = useState(""); 
  const [sukses, setSukses] = useState(""); 
  const tampil = kategori.filter((k) => k.nama.toLowerCase().includes(cari.toLowerCase())); 
  const k = modal?.k; 
 
  function buka(isi) { 
    setError(""); 
    setSukses(""); 
    setModal(isi); 
  } 
 
  async function kirim(event) { 
    event.preventDefault(); 
    const hapus = modal.aksi === "hapus"; 
    const nama = new FormData(event.currentTarget).get("nama"); 
    const hasil = await kirimJson(k ? `/api/kategori/${k.id}` : "/api/kategori", hapus ? "DELETE" : k 
? "PATCH" : "POST", hapus ? undefined : { nama }); 
    if (hasil.error) return setError(hasil.error); 
    setModal(null); 
    setSukses(hapus ? `Kategori ${k.nama} dihapus` : `Kategori ${nama} disimpan`); 
    router.refresh(); 
  } 
 
  return ( 
    <> 
      <JudulHalaman bagian="Katalog" judul="Kategori roti" keterangan="Atur pengelompokan roti agar 
pembeli mudah menemukannya."> 
        <Button onClick={() => buka({ aksi: "simpan" })}>+ Tambah kategori</Button> 
      </JudulHalaman> 
      <Pemberitahuan sukses={sukses} /> 
      <div className="kartu flex flex-col gap-3"> 
        <label className="flex max-w-xs flex-col gap-1.5 text-sm font-medium"> 
          Cari kategori 
          <input type="search" value={cari} onChange={(e) => setCari(e.target.value)} 
placeholder="Contoh: pastry" className="isian" /> 
        </label> 
        <div className="overflow-x-auto"> 
          <table className="w-full min-w-[32rem] text-left text-sm"> 
            <thead className="bg-secondary text-xs uppercase"> 
              <tr> 
                <th className="rounded-l-lg p-3">Nama kategori</th> 
                <th className="p-3">Slug</th> 
                <th className="p-3">Jumlah roti</th> 
                <th className="rounded-r-lg p-3">Tindakan</th> 
              </tr> 
            </thead> 
            <tbody> 
              {tampil.map((baris) => ( 
                <tr key={baris.id} className="border-b border-border last:border-0"> 
                  <td className="p-3">{baris.nama}</td> 
                  <td className="p-3 text-muted-foreground">{baris.slug}</td> 
                  <td className="p-3">{baris._count.produk} roti</td> 
                  <td className="flex gap-2 p-3"> 
                    <Button variant="outline" size="sm" onClick={() => buka({ aksi: "simpan", k: 
baris })}> 
                      Ubah 
                    </Button> 
                    <Button variant="destructive" size="sm" onClick={() => buka({ aksi: "hapus", k: 
baris })}> 
                      Hapus 
                    </Button> 
                  </td> 
                </tr> 
              ))} 
            </tbody> 
          </table> 
        </div> 
        <p className="text-sm text-muted-foreground">{tampil.length} kategori ditampilkan</p> 
      </div> 
 
      <Modal 
        judul={modal?.aksi === "hapus" ? `Hapus ${k.nama}?` : k ? "Ubah kategori" : "Kategori baru"} 
        buka={modal !== null} 
        onTutup={() => setModal(null)} 
      > 
        <form onSubmit={kirim} className="flex flex-col gap-4"> 
          {modal?.aksi === "hapus" ? ( 
            <p className="text-sm">Tindakan ini tidak dapat dibatalkan.</p> 
          ) : ( 
            <label className="flex flex-col gap-1.5 text-sm font-medium"> 
              Nama kategori 
              <input name="nama" defaultValue={k?.nama} required maxLength={50} placeholder="Contoh: 
Roti Musiman" className="isian" /> 
            </label> 
          )} 
          <Pemberitahuan error={error} /> 
          <div className="flex gap-2"> 
            <Button type="submit" variant={modal?.aksi === "hapus" ? "destructive" : "default"}> 
              {modal?.aksi === "hapus" ? "Hapus kategori" : "Simpan kategori"} 
            </Button> 
            <Button variant="outline" onClick={() => setModal(null)}> 
              Batal 
            </Button> 
          </div> 
        </form> 
      </Modal> 
    </> 
  ); 
} 
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { kirimJson } from "@/lib/kirim";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Pemberitahuan } from "@/components/ui/pemberitahuan";
import { JudulHalaman } from "@/components/dashboard/judul-halaman";

// modal: null, { aksi: "simpan" } untuk tambah, { aksi: "simpan", k } untuk ubah, { aksi: ...
export function KelolaKategori({ kategori }) {
  const router = useRouter();
  const [cari, setCari] = useState("");
  const [modal, setModal] = useState(null);
  const [error, setError] = useState("");
  const [sukses, setSukses] = useState("");
  const tampil = kategori.filter((k) =>
    k.nama.toLowerCase().includes(cari.toLowerCase()),
  );
  const k = modal?.k;

  function buka(isi) {
    setError("");
    setSukses("");
    setModal(isi);
  }

  async function kirim(event) {
    event.preventDefault();
    const hapus = modal.aksi === "hapus";
    const nama = new FormData(event.currentTarget).get("nama");
    const hasil = await kirimJson(
      k ? `/api/kategori/${k.id}` : "/api/kategori",
      hapus ? "DELETE" : k ? "PATCH" : "POST",
      hapus ? undefined : { nama },
    );
    if (hasil.error) return setError(hasil.error);
    setModal(null);
    setSukses(
      hapus ? `Kategori ${k.nama} dihapus` : `Kategori ${nama} disimpan`,
    );
    router.refresh();
  }

  return (
    <>
      <JudulHalaman
        bagian="Katalog"
        judul="Kategori roti"
        keterangan="Atur pengelompokan roti agar pembeli mudah menemukannya."
      >
        <Button onClick={() => buka({ aksi: "simpan" })}>
          + Tambah kategori
        </Button>
      </JudulHalaman>
      <Pemberitahuan sukses={sukses} />
      <div className="kartu flex flex-col gap-3">
        <label className="flex max-w-xs flex-col gap-1.5 text-sm font-medium">
          Cari kategori
          <input
            type="search"
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            placeholder="Contoh: pastry"
            className="isian"
          />
        </label>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[32rem] text-left text-sm">
            <thead className="bg-secondary text-xs uppercase">
              <tr>
                <th className="rounded-l-lg p-3">Nama kategori</th>
                <th className="p-3">Slug</th>
                <th className="p-3">Jumlah roti</th>
                <th className="rounded-r-lg p-3">Tindakan</th>
              </tr>
            </thead>
            <tbody>
              {tampil.map((baris) => (
                <tr
                  key={baris.id}
                  className="border-b border-border last:border-0"
                >
                  <td className="p-3">{baris.nama}</td>
                  <td className="p-3 text-muted-foreground">{baris.slug}</td>
                  <td className="p-3">{baris._count.produk} roti</td>
                  <td className="flex gap-2 p-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => buka({ aksi: "simpan", k: baris })}
                    >
                      Ubah
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => buka({ aksi: "hapus", k: baris })}
                    >
                      Hapus
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-muted-foreground">
          {tampil.length} kategori ditampilkan
        </p>
      </div>

      <Modal
        judul={
          modal?.aksi === "hapus"
            ? `Hapus ${k.nama}?`
            : k
              ? "Ubah kategori"
              : "Kategori baru"
        }
        buka={modal !== null}
        onTutup={() => setModal(null)}
      >
        <form onSubmit={kirim} className="flex flex-col gap-4">
          {modal?.aksi === "hapus" ? (
            <p className="text-sm">Tindakan ini tidak dapat dibatalkan.</p>
          ) : (
            <label className="flex flex-col gap-1.5 text-sm font-medium">
              Nama kategori
              <input
                name="nama"
                defaultValue={k?.nama}
                required
                maxLength={50}
                placeholder="Contoh: 
Roti Musiman"
                className="isian"
              />
            </label>
          )}
          <Pemberitahuan error={error} />
          <div className="flex gap-2">
            <Button
              type="submit"
              variant={modal?.aksi === "hapus" ? "destructive" : "default"}
            >
              {modal?.aksi === "hapus" ? "Hapus kategori" : "Simpan kategori"}
            </Button>
            <Button variant="outline" onClick={() => setModal(null)}>
              Batal
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
