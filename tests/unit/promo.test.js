import { describe, expect, test } from "vitest";
import { hitungHarga, sisaPromo, tempelHarga } from "@/lib/promo";
const promo = {
    aktif: true,
    persenDiskon: 20,
    jamMulai: "06:00",
    jamSelesai: "09:00",
    produk: [{
        produkId: 1
    }]
};
const croissant = { id: 1, harga: 24000 };
const wib = (jam) => new Date(`2026-12-28T${jam}+07:00`);
describe("hitungHarga", () => {
    test.each([
        ["05:59:59", 24000],
        ["06:00:00", 19200],
        ["08:59:59", 19200],
        ["09:00:00", 24000],
    ])("pukul %s WIB harganya %i", (jam, harga) => {
        expect(hitungHarga(croissant, promo, wib(jam)).harga).toBe(harga);
    });
    test("promo yang dimatikan tidak memotong harga", () => {
        expect(hitungHarga(croissant, {...promo, aktif: false }, wib("07:00:00"))).toEqual({
            harga: 24000,
            diskon: 0,
            promo: false
        });
    });
    test("roti yang tidak ikut promo tetap harga normal", () => {
        expect(hitungHarga({ id: 2, harga: 18000 }, promo, wib("07:00:00")).harga).toBe(18000);
    });
    test("tanpa promo di database, harga tetap normal", () => {
        expect(hitungHarga(croissant, null, wib("07:00:00")).harga).toBe(24000);
    });
    test("potongan dibulatkan ke rupiah terdekat", () => {
        expect(hitungHarga({ id: 1, harga: 12345 }, {...promo, persenDiskon: 15 },
            wib("07:00:00"))).toEqual({ harga: 10493, diskon: 1852, promo: true });
    });
});
test("tempelHarga menambah hargaPromo dan sedangPromo", () => {
    expect(tempelHarga(croissant, promo, wib("07:00:00"))).toMatchObject({
        harga: 24000,
        hargaPromo: 19200,
        sedangPromo: true,
        persenPromo: 20
    });
});
test("sisaPromo menghitung mundur sampai jam selesai", () => {
    expect(sisaPromo(promo, wib("07:35:24"))).toBe(((1 * 60 + 24) * 60 + 36) * 1000);
});