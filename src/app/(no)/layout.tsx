import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "../globals.css";
import { dictionaries } from "@/data/siteContent";

const meta = dictionaries.no.metadata;

export const metadata: Metadata = {
  metadataBase: new URL("https://dakiflis.no"),
  title: meta.title,
  description: meta.description,
  alternates: {
    canonical: "/",
    languages: {
      nb: "/",
      en: "/en",
    },
  },
  openGraph: {
    title: meta.ogTitle,
    description: meta.ogDescription,
    type: "website",
    locale: meta.ogLocale,
  },
};

export default function NorwegianRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nb">
      <body>{children}</body>
    </html>
  );
}
