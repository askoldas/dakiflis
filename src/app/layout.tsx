import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DAKIFLIS | Beyond Ordinary Tiling — Specialist Tiling in Norway",
  description:
    "DAKIFLIS delivers expert tiling solutions and exceptional craftsmanship across Norway. Industrial and commercial tiling, residential tiling, specialist feature tiling, and complete bathroom renovations.",
  openGraph: {
    title: "DAKIFLIS | Beyond Ordinary Tiling",
    description:
      "Expert tiling solutions. Exceptional craftsmanship. From large-scale projects to intricate details.",
    type: "website",
    locale: "nb_NO",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>{children}</body>
    </html>
  );
}
