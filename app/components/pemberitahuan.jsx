import { cn } from "@/lib/utils";

// Kotak pesan hijau (berhasil) atau merah (gagal), dibacakan oleh pembaca layar.
export function Pemberitahuan({ sukses, error }) {
  if (!sukses && !error) return null;

  return (
    <p
      role={error ? "alert" : "status"}
      className={cn(
        "rounded-xl px-4 py-3 text-sm font-medium",
        error
          ? "bg-destructive/10 text-destructive"
          : "bg-sukses-latar text-sukses",
      )}
    >
      {error || sukses}
    </p>
  );
}
