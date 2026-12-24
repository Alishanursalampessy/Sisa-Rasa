import { describe, expect, test } from "vitest";
import { slugify } from "@/lib/api";
import { hitungOngkir } from "@/lib/ongkir";
import { bolehBatal, statusBerikutnya } from "@/lib/status";
import { skemaProduk } from "@/lib/validasi/produk";
import { skemaPromo } from "@/lib/validasi/promo";
const roti = { nama: "Croissant Madu", deskripsi: "Renyah", harga: 29000, stok: 16, kategoriId: 1 };
const pesan = (skema, data) => skema.safeParse(data).error ? .issues[0].message;
describe("validasi", () => {
    test("roti yang lengkap diterima", () => {
        expect(skemaProduk.safeParse(roti).success).toBe(true);
    });
    test.each([
        [{ nama: " " }, "Nama roti wajib diisi"],
        [{ harga: "mahal" }, "Harga harus berupa angka bulat"],
        [{ harga: 0 }, "Harga harus lebih dari 0"],
        [{ stok: -1 }, "Stok tidak boleh minus"],
    ])("roti dengan %o ditolak", (ubahan, harapan) => {
        expect(pesan(skemaProduk, {...roti, ...ubahan })).toBe(harapan);
    });
    test("potongan promo di atas 90 persen ditolak", () => {
        expect(pesan(skemaPromo, { persenDiskon: 95 })).toBe("Potongan harus angka 1 sampai 90");
    });
    test("jam promo 24:00 ditolak", () => {
        expect(pesan(skemaPromo, { jamMulai: "24:00" })).toMatch("harus berbentuk JJ:MM");
    });
});
describe("pesanan", () => {
    test("pesanan ambil di toko tidak melewati status Dikirim", () => {
        expect(statusBerikutnya({ metode: "AMBIL_DI_TOKO", status: "DIPROSES" })).toBe("SIAP_DIAMBIL");
        expect(statusBerikutnya({ metode: "DIANTAR", status: "DIPROSES" })).toBe("DIKIRIM");
    })
    test("pesanan selesai atau batal tidak punya status berikutnya", () => {
        expect(statusBerikutnya({ metode: "DIANTAR", status: "SELESAI" })).toBeUndefined();
        expect(statusBerikutnya({ metode: "DIANTAR", status: "DIBATALKAN" })).toBeUndefined();
    });
    test("pembeli hanya bisa membatalkan saat status Dibuat", () => {
        expect(bolehBatal("DIBUAT", false)).toBe(true);
        expect(bolehBatal("DIPROSES", false)).toBe(false);
        expect(bolehBatal("DIPROSES", true)).toBe(true);
    });
    test("kota di luar jangkauan tidak punya ongkir", () => {
        expect(hitungOngkir("Kota Bandung")).toBe(10000);
        expect(hitungOngkir("Kota Bogor")).toBeNull();
    });
});
test("slugify membuang huruf beraksen dan simbol", () => {
    expect(slugify(" Pâté & Croissant! ")).toBe("pate-croissant");
});