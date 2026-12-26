"use client";

import { useEffect, useRef } from "react";

// Modal memakai <dialog> bawaan browser. Tampil selama prop buka bernilai true.
export function Modal({ judul, buka, onTutup, children }) {
  const dialog = useRef(null);

  useEffect(() => {
    if (buka) dialog.current.showModal();
    else dialog.current.close();
  }, [buka]);

  return (
    <dialog
      ref={dialog}
      onClose={onTutup}
      aria-label={judul}
"use client"; 
 
import { useEffect, useRef } from "react"; 
 
// Modal memakai <dialog> bawaan browser. Tampil selama prop buka bernilai true. 
export function Modal({ judul, buka, onTutup, children }) { 
  const dialog = useRef(null); 
 
  useEffect(() => { 
    if (buka) dialog.current.showModal(); 
    else dialog.current.close(); 
  }, [buka]); 
 
  return ( 
    <dialog 
      ref={dialog} 
      onClose={onTutup} 
      aria-label={judul} 
      className="m-auto w-[min(28rem,calc(100%-2rem))] rounded-2xl border border-border bg-card p-6 
text-foreground backdrop:bg-black/50"
    >
      <h2 className="mb-4 font-heading text-2xl font-semibold">{judul}</h2>
      {buka && children}
    </dialog>
  );
}
