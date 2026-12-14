import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import OpeningPreloader from "@/components/OpeningPreloader";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dinas Perhubungan | Pemerintah Kabupaten Banyumas",
  description:
    "Portal Resmi Dinas Perhubungan Pemerintah Kabupaten Banyumas — Informasi Layanan Pengujian Kendaraan Bermotor (PKB), ATCS, Perparkiran, LPJU, PPID, Berita, dan Pengaduan Masyarakat.",
  icons: {
    icon: "/images/logo-bms.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-slate-100 text-slate-900">
        <div id="top" />
        <OpeningPreloader />
        <SiteHeader />
        <main className="flex-1 w-full">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
