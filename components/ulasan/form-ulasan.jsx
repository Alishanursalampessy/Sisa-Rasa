"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { kirimJson } from "@/lib/kirim";
import { Button } from "@/components/ui/button";
import { Pemberitahuan } from "@/components/ui/pemberitahuan";

// Tulis ulasan baru, atau ubah ulasan sendiri jika prop ulasan diisi.
export function FormUlasan({ produkId, ulasan }) {
  const router = useRouter();
  const [hasil, setHasil] = useState({});
  const url = ulasan ? `/api/ulasan/${ulasan.id}` : "/api/ulasan";

  async function kirim(method, body, sukses) {
    const { error } = await kirimJson(url, method, body);
    setHasil(error ? { error } : { sukses });
    if (!error) router.refresh();
  }

  function simpan(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const isi = { rating: Number(data.get("rating")), isi: data.get("isi") };
    kirim(ulasan ? "PATCH" : "POST", ulasan ? isi : { ...isi, produkId }, "Ulasan disimpan");
  }

  return (
    <form onSubmit={simpan} className="flex flex-col gap-3 rounded-xl bg-secondary p-4 text-sm font-medium">
      <label className="flex items-center gap-2">
        Rating
        <select name="rating" defaultValue={ulasan?.rating ?? 5} className="isian w-auto">
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>{"★".repeat(n)}</option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1.5">
        {ulasan ? "Ulasanmu" : "Tulis ulasan"}
        <textarea
          name="isi"
          defaultValue={ulasan?.isi}
          required
          maxLength={500}
          rows={3}
          className="isian"
        />
      </label>
      <Pemberitahuan {...hasil} />
      <div className="flex gap-2">
        <Button type="submit">{ulasan ? "Simpan perubahan" : "Kirim ulasan"}</Button>
        {ulasan && (
          <Button
            type="button"
            variant="outline"
            onClick={() => kirim("DELETE", undefined, "Ulasan dihapus")}
          >
            Hapus ulasan
          </Button>
        )}
      </div>
    </form>
  );
}