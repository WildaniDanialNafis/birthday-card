import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Selamat Ulang Tahun, Mas Yusfi",
  description: "Sebuah surat kecil dari Nafis untuk Mas Yusfi.",
  applicationName: "Birthday For Mas Yusfi",
  referrer: "strict-origin-when-cross-origin",
  creator: "Nafis",
  robots: { index: false, follow: false },
  alternates: {
    canonical: "https://birthday-for-mas-yusfi.pages.dev",
  },
  openGraph: {
    title: "Selamat Ulang Tahun, Mas Yusfi",
    description: "Sebuah surat kecil dari Nafis untuk Mas Yusfi.",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Selamat Ulang Tahun, Mas Yusfi",
    description: "Sebuah surat kecil dari Nafis untuk Mas Yusfi.",
  },
  icons: { icon: "/icon.svg", shortcut: "/icon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4f0e8",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id">
      <body className="Ryuo6a_variable">{children}</body>
    </html>
  );
}
