import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Selamat Ulang Tahun, Mas Yusfi",
  description: "Semangat terus, Mas. Ada surat kecil dari Nafis.",
  applicationName: "Birthday For Mas Yusfi",
  referrer: "strict-origin-when-cross-origin",
  creator: "Nafis",
  robots: { index: false, follow: false },
  alternates: {
    canonical: "https://birthday-for-mas-yusfi.pages.dev",
  },
  openGraph: {
    title: "Selamat Ulang Tahun, Mas Yusfi",
    description: "Semangat terus, Mas. Ada surat kecil dari Nafis.",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Selamat Ulang Tahun, Mas Yusfi",
    description: "Semangat terus, Mas. Ada surat kecil dari Nafis.",
  },
  icons: { icon: "/icon.svg", shortcut: "/icon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111015",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id">
      <body className="Ryuo6a_variable">{children}</body>
    </html>
  );
}
