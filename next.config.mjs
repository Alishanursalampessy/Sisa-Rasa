/** @type {import('next').NextConfig} */
const nextConfig = {
  // cacheComponents bawaan sengaja tidak dipakai: harga promo berubah menurut jam,
  // jadi semua halaman toko dirender saat dibuka, bukan saat build.
  images: {
    // Foto roti yang diunggah admin disimpan di Supabase Storage (gelombang 4).
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
