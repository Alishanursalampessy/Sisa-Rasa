"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Pemberitahuan } from "@/components/ui/pemberitahuan";

export function FormProfil({ nama, email, noHp }) {
  const router = useRouter();
  const [hasil, setHasil] = useState({});

  async function simpan(event) {
    event.preventDefault();

    const name = new FormData(event.currentTarget).get("nama").trim();
    if (name.length < 2) {
      return setHasil({ error: "Nama minimal 2 karakter" });
    }

    const { error } = await authClient.updateUser({ name });
    setHasil(
      error
        ? { error: "Gagal menyimpan, coba login ulang" }
        : { sukses: "Nama berhasil diubah" },
    );

    if (!error) router.refresh();
  }

  return (
    <form onSubmit={simpan} className="flex flex-col gap-4 text-sm font-medium">
      <label className="flex flex-col gap-1.5">
        Nama
        <input
          name="nama"
          defaultValue={nama}
          required
          maxLength={60}
          className="isian"
        />
      </label>

      <label className="flex flex-col gap-1.5">
        Email
        <input value={email} readOnly className="isian text-muted-foreground" />
      </label>

      <label className="flex flex-col gap-1.5">
        Nomor telepon (dari alamat utama)
        <input
          value={noHp ?? "Belum ada alamat"}
          readOnly
          className="isian text-muted-foreground"
        />
      </label>

      <Pemberitahuan {...hasil} />
      <Button type="submit" className="w-fit">
        Simpan nama
      </Button>
    </form>
  );
}
