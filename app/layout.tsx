import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.scss";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "КЕЛЕШ – Мариян Маринов | Автобиографичен роман",
  description:
    "„Мислиш, че животът ти е труден? Прочети моята история.“ Една брутално откровена изповед за паданията, поуките и новото начало. Поръчай директно от автора.",
  verification: {
    google: "frgUALBlhZ4Vz425oLnQPRi1jrW22gsdKNLoQQcSpHk", // <-- Поставете копирания код тук
  },
  openGraph: {
    title: "КЕЛЕШ – Мариян Маринов",
    description:
      "Една брутално откровена изповед за паданията, поуките и новото начало. Поръчай книгата директно от автора с преглед преди плащане.",
    url: "https://vercel.app",
    siteName: "КЕЛЕШ – Мариян Маринов",
    images: [
      {
        url: "https://vercel.app/assets/cover-jivota-na-edin-kelesh.png",
        width: 800,
        height: 1067,
        alt: "Корица на книгата КЕЛЕШ – Мариян Маринов",
      },
    ],
    locale: "bg_BG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "КЕЛЕШ – Мариян Маринов",
    description:
      "Една брутално откровена изповед за паданията, поуките и новото начало.",
    images: ["https://vercel.app/assets/cover-jivota-na-edin-kelesh.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="bg"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
