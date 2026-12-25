# Sisarasa

Toko roti online dengan Promo Roti Pagi setiap hari pukul 06.00 sampai 09.00 WIB.

- Tim: [nama tim]
- Live: https://[alamat-vercel].vercel.app
- Mentor: [nama mentor]

## Anggota dan pembagian fitur

| Nama  | NPM   | Peran   | Fitur yang dipegang                                      |
| ----- | ----- | ------- | -------------------------------------------------------- |
| Caca  | [NPM] | Ketua   | Login, role, profil, buku alamat, kerangka toko          |
| Cici  | [NPM] | Anggota | Beranda, menu, detail roti, ulasan, rekomendasi AI, test |
| Naila | [NPM] | Anggota | Dashboard, CRUD roti dan kategori, promo, upload foto    |
| Safa  | [NPM] | Anggota | Keranjang, checkout, pesanan, email, laporan PDF         |

## Akun demo

| Role    | Email           | Kata sandi     |
| ------- | --------------- | -------------- |
| Admin   | admin@demo.id   | AdminDemo123   |
| Pembeli | pembeli@demo.id | PembeliDemo123 |

## Cara mencoba Promo Roti Pagi

Promo berlaku pukul 06.00 sampai sebelum 09.00 WIB. Di luar jam itu, masuk sebagai admin, buka Promo
Roti Pagi di dashboard, lalu geser jam mulai dan jam selesai supaya mencakup jam sekarang. Kembalikan
setelah selesai.

## Teknologi

Next.js 16 (App Router), React 19, Tailwind CSS 4, shadcn/ui, Prisma 7, PostgreSQL di Supabase,
Better Auth, Zod, dan API Wilayah Indonesia.

## ERD

![ERD Sisarasa](docs/erd.png)

## Cara menjalankan di lokal

1. `npm ci`
2. Salin `.env.example` menjadi `.env`, lalu isi nilainya.
3. `npx prisma migrate deploy`
4. `npm run db:seed`
5. `npm run dev`, lalu buka http://localhost:3000
   Perintah lain: `npm run lint`, `npm test`, dan `npm run test:e2e`.

## REST API

Koleksi Postman ada di `docs/sisarasa.postman_collection.json`. Resource utama adalah `/api/produk`
(GET, POST, PATCH, DELETE, dan pencarian `?cari=`).

## AI Log

| Tanggal      | Anggota | Tool        | Untuk apa                           | File atau fitur |
| ------------ | ------- | ----------- | ----------------------------------- | --------------- |
| [2026-12-22] | [nama]  | [nama tool] | [misalnya: panduan dan contoh kode] | [lib/promo.js]  |

## Fitur eksplorasi yang diklaim

| Fitur                   | Pemilik | Lokasi kode                                        |
| ----------------------- | ------- | -------------------------------------------------- |
| Login Google            | Caca    | `lib/auth.js`, `components/akun/tombol-google.jsx` |
| Automated test          | Cici    | `tests/`                                           |
| Rekomendasi AI (Gemini) | Cici    | `lib/gemini.js`, `app/api/rekomendasi/route.js`    |
| Upload foto roti        | Naila   | `lib/storage.js`, `app/api/upload/route.js`        |
| Notifikasi email        | Safa    | `lib/email.js`                                     |
| Laporan PDF             | Safa    | `lib/laporan-pdf.jsx`, `app/api/laporan/route.js`  |
