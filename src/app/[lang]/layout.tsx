import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { hasLocale, getDictionary, supportedLocales } from "./dictionaries";
import type { Locale } from "./dictionaries";
import DatadogInit from "@/components/DatadogInit";
import RestaurantJsonLd from "@/components/RestaurantJsonLd";
import { SITE_URL } from "@/lib/site";
import { IS_LAUNCHED } from "@/config/ordering";
import { ANNOUNCEMENT_STORAGE_KEY } from "@/config/announcement";
import "../globals.css";
import { Fraunces } from "next/font/google";

// Display serif for headlines only (body keeps the system/sans stack).
const display = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  axes: ["opsz", "SOFT"],
});

export const viewport: Viewport = {
  themeColor: "#f9f6ea",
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
    ? "Sovrano Kitchen | Pizza Auténtica en Newark, DE"
    : "Sovrano Kitchen | Authentic Pizza & Catering in Newark, DE";

  const description = isEs
    ? "Ordena pizzas gourmet frescas, strombolis, calzones, alitas y catering en línea. Entrega rápida en Newark, DE. 681 E Chestnut Hill Rd."
    : "Order fresh artisan stone-baked pizzas, calzones, Philly cheesesteaks, and catering in Newark, DE. Fast local delivery & pickup.";

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords: [
      "Pizza Newark DE",
      "Gourmet Pizza Newark Delaware",
      "Pizza delivery Newark DE",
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
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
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
      className={`${display.variable} scroll-smooth overflow-x-clip w-full max-w-full`}
    >
      <body className="bg-ink text-cream antialiased overflow-x-clip w-full max-w-full relative">
        <script
          // Runs before the announcement bar is painted; avoids flash + layout shift.
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('${ANNOUNCEMENT_STORAGE_KEY}'))document.documentElement.setAttribute('data-offer-dismissed','1')}catch(e){}`,
          }}
        />
        {IS_LAUNCHED && <RestaurantJsonLd />}
        <DatadogInit />
        {children}
      </body>
    </html>
  );
}