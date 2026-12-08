import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Inter, Jost } from "next/font/google";
import type { ReactNode } from "react";
import { SplashGuard } from "@/components/splash/splash-guard";
import { SplashScreen } from "@/components/splash/splash-screen";
import { routing } from "@/i18n/routing";
import { initPage, type LocaleParams } from "@/lib/page";
import "../globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jost = Jost({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-jost" });

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await initPage({ params });
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: { default: t("title"), template: "%s — Lumora" }, description: t("description") };
}

export default async function LocaleLayout({ children, params }: LocaleParams & { children: ReactNode }) {
  const { locale } = await initPage({ params });
  return (
    <html lang={locale} className={`${inter.variable} ${jost.variable}`} suppressHydrationWarning>
      <body className="font-sans">
        <SplashGuard />
        <NextIntlClientProvider>
          <SplashScreen />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
