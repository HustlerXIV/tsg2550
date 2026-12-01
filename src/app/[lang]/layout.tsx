import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getDictionary } from "@/dictionaries";
import { hasLocale, LOCALES } from "@/lib/i18n";
import { alternatesFor } from "@/lib/metadata";
import { SITE } from "@/lib/site";
import "../globals.css";

type Props = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  return {
    metadataBase: new URL(SITE.url),
    title: { default: meta.siteName, template: meta.titleTemplate },
    description: meta.description,
    icons: { icon: "/logo.png" },
    alternates: alternatesFor("/", lang),
    openGraph: {
      type: "website",
      locale: meta.ogLocale,
      siteName: meta.siteName,
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#7A1F2B",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ lang: string }> }>) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <html lang={lang}>
      <body className="font-sans antialiased">
        <Header
          lang={lang}
          site={dict.site}
          nav={dict.nav}
          t={dict.header}
        />
        <main>{children}</main>
        <Footer lang={lang} dict={dict} />
      </body>
    </html>
  );
}
