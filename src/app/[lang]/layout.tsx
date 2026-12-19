import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import { hasLocale, supportedLocales } from "./dictionaries";
import type { Locale } from "./dictionaries";
import DatadogInit from "@/components/DatadogInit";
import RestaurantJsonLd from "@/components/RestaurantJsonLd";
import SovranoMascot from "@/components/SovranoMascot";
import { SITE_URL } from "@/lib/site";
import { IS_LAUNCHED } from "@/config/ordering";
import { ANNOUNCEMENT_STORAGE_KEY } from "@/config/announcement";
import "../globals.css";
import { Oswald, Montserrat } from "next/font/google";

const headingFont = Oswald({
  subsets: ["latin", "latin-ext"],
  weight: "600",
  display: "swap",
  variable: "--font-heading",
});

const bodyFont = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-body",
});

export const viewport: Viewport = {
  themeColor: "#F9F7EA",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export async function generateStaticParams() {
  return supportedLocales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isEs = lang === "es";

  const title = isEs
    ? "Sovrano Kitchen | Pizza Auténtica, Comida Latina y Catering en Newark, DE"
    : "Sovrano Kitchen | Authentic Pizza, Latin Food & Catering in Newark, DE";

  const description = isEs
    ? "Ordena pizzas gourmet frescas, comida latina (pupusas, tacos), strombolis, calzones, cheesesteaks, alitas y catering en Newark, DE. 681 E Chestnut Hill Rd."
    : "Order fresh artisan stone-baked pizzas, authentic Latin food (pupusas, tacos), calzones, Philly cheesesteaks, and catering in Newark, DE. Fast local delivery & pickup.";

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords: [
      "Pizza Newark DE",
      "Gourmet Pizza Newark Delaware",
      "Pizza delivery Newark DE",
      "Latin Food Newark DE",
      "Pupusas Newark DE",
      "Tacos Newark DE",
      "Philly Cheesesteaks Newark DE",
      "Calzones Newark",
      "Strombolis Newark",
      "Best pizza near University of Delaware",
      "Catering Newark DE",
      "Italian restaurant Newark DE",
      "Sovrano Kitchen",
    ],
    authors: [{ name: "Sovrano Kitchen" }],
    creator: "Sovrano Kitchen",
    publisher: "Sovrano Kitchen",
    robots: IS_LAUNCHED
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
          },
        }
      : {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        },
    alternates: {
      canonical: `/${lang}`,
      languages: { en: "/en", es: "/es" },
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${lang}`,
      siteName: "Sovrano Kitchen",
      locale: isEs ? "es_US" : "en_US",
      type: "website",
      images: [
        {
          url: `${SITE_URL}/images/hero-pepperoni.jpg`,
          width: 1200,
          height: 630,
          alt: "Sovrano Kitchen Newark DE",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/images/hero-pepperoni.jpg`],
    },
    icons: {
      icon: [
        { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      ],
      apple: [
        { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
    appleWebApp: {
      capable: true,
      statusBarStyle: "black-translucent",
      title: "Sovrano Kitchen",
    },
    manifest: "/manifest.webmanifest",
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      suppressHydrationWarning /* AnnouncementBar sets data-offer-dismissed pre-paint */
      className={`${headingFont.variable} ${bodyFont.variable} scroll-smooth overflow-x-clip w-full max-w-full`}
    >
      <body className="bg-bg text-text font-sans antialiased overflow-x-clip w-full max-w-full relative">
        <Script
          id="announcement-init"
          strategy="beforeInteractive"
          // Runs before the announcement bar is painted; avoids flash + layout shift.
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('${ANNOUNCEMENT_STORAGE_KEY}'))document.documentElement.setAttribute('data-offer-dismissed','1')}catch(e){}`,
          }}
        />
        {IS_LAUNCHED && <RestaurantJsonLd />}
        <DatadogInit />
        {children}
        <SovranoMascot lang={lang} />
      </body>
    </html>
  );
}