import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-judul",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Sisarasa, toko roti online",
    template: "%s | Sisarasa",
  },
  description:
    "Toko roti online dengan Promo Roti Pagi setiap hari pukul 06.00 sampai 09.00 WIB.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
