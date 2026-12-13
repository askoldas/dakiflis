import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "../globals.css";
import { dictionaries } from "@/data/siteContent";

const meta = dictionaries.en.metadata;

export const metadata: Metadata = {
  metadataBase: new URL("https://dakiflis.no"),
  title: meta.title,
  description: meta.description,
  alternates: {
    canonical: "/en",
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

export default function EnglishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
