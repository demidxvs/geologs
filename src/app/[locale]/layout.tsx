import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { geist } from "@/src/lib/font";
import { isLocale } from "@/src/lib/i18n";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://geologs.lv"),
  title: {
    default: "GEOLOGS.LV — ģeoloģija, urbumi un ģeotermālā apkure",
    template: "%s | GEOLOGS.LV",
  },
  description: "Inženierģeoloģiskā izpēte, ūdens urbumi un ģeotermālie risinājumi Latvijā.",
  openGraph: {
    type: "website",
    siteName: "GEOLOGS.LV",
  },
  twitter: { card: "summary" },
};

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale} className={geist.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <a className="skip-link" href="#main">
          {locale === "lv"
            ? "Pāriet uz saturu"
            : locale === "ru"
              ? "Перейти к содержанию"
              : "Skip to content"}
        </a>
        {children}
      </body>
    </html>
  );
}
