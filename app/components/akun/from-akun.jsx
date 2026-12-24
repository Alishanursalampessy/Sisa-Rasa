"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Button, kelasTombol } from "@/components/ui/button";
// Pesan Better Auth berbahasa Inggris, jadi kode yang umum diterjemahkan.
const PESAN = {
  INVALID_EMAIL_OR_PASSWORD: "Email atau kata sandi salah",
  USER_ALREADY_EXISTS: "Email itu sudah terdaftar",
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "Email itu sudah terdaftar",
  PASSWORD_TOO_SHORT: "Kata sandi minimal 8 karakter",
};
// mode "masuk" untuk /login, mode "daftar" untuk /register.
export function FormAkun({ mode }) {
  const router = useRouter();
  const [pesan, setPesan] = useState("");
  const [proses, setProses] = useState(false);
  const daftar = mode === "daftar";
  async function kirim(event) {
    event.preventDefault();
    const { nama, email, password } = Object.fromEntries(
      new FormData(event.currentTarget),
    );
    setProses(true);
    setPesan("");
    const { error } = daftar
      ? await authClient.signUp.email({ name: nama.trim(), email, password })
      : await authClient.signIn.email({ email, password });
    setProses(false);
    if (error) setPesan(PESAN[error.code] ?? "Gagal, coba lagi");
    else router.refresh();
  }
  return (
    <form onSubmit={kirim} className="flex flex-col gap-4">
      {daftar && (
        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Nama lengkap
          <input
            name="nama"
            required
            maxLength={60}
            autoComplete="name"
            className="isian"
          />
        </label>
      )}
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Email
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className="isian"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Kata sandi
        <input
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete={daftar ? "new-password" : "current-password"}
          className="isian"
        />
      </label>
      {pesan && (
        <p role="alert" className="text-sm text-destructive">
          {pesan}
        </p>
      )}
      <Button type="submit" disabled={proses}>
        {proses ? "Memproses..." : daftar ? "Daftar akun →" : "Masuk →"}
      </Button>
      <Link
        href={daftar ? "/login" : "/register"}
        className={kelasTombol({ variant: "outline", className: "w-fit" })}
      >
        {daftar ? "Kembali ke masuk" : "Buat akun"}
      </Link>
    </form>
  );
}
