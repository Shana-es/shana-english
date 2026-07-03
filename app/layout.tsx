import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, Vazirmatn } from "next/font/google";
import { site, SITE_URL } from "@/lib/site";
import { buildJsonLd } from "@/lib/seo";
import { LangProvider } from "@/components/LangProvider";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const vazir = Vazirmatn({
  variable: "--font-vazir",
  subsets: ["arabic", "latin"],
  display: "swap",
});

const description =
  "Shamim Esfandiyar is an English and IELTS teacher offering IELTS preparation, general English (A1–C2), courses for kids and teens, and private lessons — taught bilingually in English and Persian.";

const title = "IELTS with Shamim — English & IELTS Coaching";

export const viewport: Viewport = {
  themeColor: "#0e1b2b",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s — IELTS with Shamim",
  },
  description,
  applicationName: "IELTS with Shamim",
  authors: [{ name: "Shamim Esfandiyar" }],
  creator: "Shamim Esfandiyar",
  alternates: { canonical: "/" },
  keywords: [
    "IELTS",
    "IELTS preparation",
    "IELTS coaching",
    "IELTS teacher",
    "English teacher",
    "learn English",
    "English lessons online",
    "Pre-IELTS",
    "General English A1 C2",
    "Shamim Esfandiyar",
    "آیلتس",
    "آموزش آیلتس",
    "آموزش زبان انگلیسی",
    "کلاس آنلاین زبان",
    "شمیم اسفندیار",
  ],
  openGraph: {
    title,
    description,
    url: "/",
    type: "website",
    siteName: "IELTS with Shamim",
    locale: "en_US",
    alternateLocale: ["fa_IR"],
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "IELTS with Shamim — Shamim Esfandiyar, English and IELTS teacher",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

const jsonLd = buildJsonLd();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${fraunces.variable} ${inter.variable} ${vazir.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-graphite">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#hero"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-teal focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-paper"
        >
          Skip to content
        </a>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
