// Judul seragam untuk semua halaman dashboard. children = tombol di kanan. 
export function JudulHalaman({ bagian, judul, keterangan, children }) { 
  return ( 
    <div className="flex flex-wrap items-center justify-between gap-4"> 
      <div> 
        <p className="label-kecil">Sisarasa / {bagian}</p> 
        <h1 className="font-heading text-3xl font-semibold lg:text-4xl">{judul}</h1> 
        <p className="mt-1 text-sm text-muted-foreground">{keterangan}</p> 
      </div> 
      {children} 
    </div> 
  );
}
  )}
