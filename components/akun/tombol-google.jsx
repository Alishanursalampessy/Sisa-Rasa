"use client";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Pemberitahuan } from "@/components/ui/pemberitahuan";
// gagal: true jika pengguna baru saja kembali dari Google tanpa berhasil masuk.
export function TombolGoogle({ gagal }) {
  const [error, setError] = useState(
    gagal ? "Masuk dengan Google gagal, coba lagi" : "",
  );
  async function masuk() {
    const hasil = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
      errorCallbackURL: "/login",
    });
    if (hasil.error) setError("Masuk dengan Google gagal, coba lagi");
  }
  return (
    <div className="flex flex-col gap-3">
      <Button variant="outline" className="border-border" onClick={masuk}>
        Masuk dengan Google
      </Button>
      <Pemberitahuan error={error} />
    </div>
  );
}
