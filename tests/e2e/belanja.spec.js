import { expect, test } from "@playwright/test";
test("mencari roti menyaring daftar menu", async({ page }) => {
    await page.goto("/menu");
    await page.getByLabel("Cari nama roti").fill("croissant");
    await expect(page).toHaveURL(/cari=croissant/);
    await expect(page.getByRole("status")).toHaveText("1 hasil untuk “croissant”");
    await expect(page.getByRole("heading", { name: "Croissant Butter" })).toBeVisible();
});
test("tamu dialihkan ke halaman login", async({ page }) => {
    await page.goto("/checkout");
    await expect(page).toHaveURL(/\/login/);
});
test("pembeli bisa memesan lalu membatalkan", async({ page }) => {
    await page.goto("/login");
    await page.getByLabel("Email").fill("dina@demo.id");
    await page.getByLabel("Kata sandi").fill("PembeliDemo123");
    await page.getByRole("button", { name: "Masuk →" }).click();
    await expect(page).toHaveURL("/");
    await page.goto("/roti/croissant-butter");
    await page.getByRole("button", { name: /keranjang/i }).click();
    await expect(page.getByRole("link", { name: /Keranjang \(\d+\)/ })).toBeVisible();
    await page.goto("/checkout");
    await page.getByRole("button", { name: /Buat pesanan/ }).click();
    await expect(page.getByRole("heading", { name: "Pesanan berhasil dibuat." })).toBeVisible();
    await page.getByRole("link", { name: /Lacak pesanan/ }).click();
    await page.getByRole("button", { name: "Batalkan pesanan" }).click();
    await page.getByRole("button", { name: "Ya, lanjutkan" }).click();
    await expect(page.getByText("Pesanan ini dibatalkan.")).toBeVisible();
});