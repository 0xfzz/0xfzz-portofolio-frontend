import type { Metadata, Viewport } from "next";
import { Inter, Fira_Code } from "next/font/google";
import Script from "next/script";
import { preload } from "react-dom";
import "./globals.css";
import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getBaseUrl } from "@/lib/utils";
import { getSiteConfig, getContactData } from "@/lib/content";
import { DEFAULT_ROBOTS } from "@/lib/seo";
import { getPersonSchema, getWebsiteSchema } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { THEME_INIT_SCRIPT } from "@/lib/theme";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const siteConfig = await getSiteConfig();

  if (!siteConfig.metadata?.title) {
    throw new Error(
      "Site configuration error: 'metadata.title' is required in site-config.json"
    );
  }

  if (!siteConfig.metadata?.description) {
    throw new Error(
      "Site configuration error: 'metadata.description' is required in site-config.json"
    );
  }

  const baseUrl = new URL(getBaseUrl());
  const siteName = siteConfig.metadata.name;
  const googleVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
  const bingVerification = process.env.NEXT_PUBLIC_BING_VERIFICATION;

  return {
    metadataBase: baseUrl,
    title: {
      default: siteConfig.metadata.title,
      template: `%s | ${siteName}`,
    },
    description: siteConfig.metadata.description,
    applicationName: siteName,
    authors: [{ name: siteName, url: baseUrl }],
    creator: siteName,
    publisher: siteName,
    keywords: siteConfig.metadata.keywords,
    robots: DEFAULT_ROBOTS,
    alternates: {
      types: {
        "application/rss+xml": [
          { url: "/rss.xml", title: `${siteName} Blog RSS Feed` },
        ],
      },
    },
    openGraph: {
      title: siteConfig.metadata.title,
      description: siteConfig.metadata.description,
      url: "/",
      siteName: siteConfig.metadata.title,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: siteConfig.metadata.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: siteConfig.metadata.title,
      description: siteConfig.metadata.description,
      images: ["/opengraph-image"],
    },
    icons: {
      icon: [
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon.ico" },
      ],
      apple: [{ url: "/apple-touch-icon.png" }],
    },
    manifest: "/manifest.webmanifest",
    ...(googleVerification || bingVerification
      ? {
          verification: {
            ...(googleVerification ? { google: googleVerification } : {}),
            ...(bingVerification
              ? {
                  other: {
                    "msvalidate.01": bingVerification,
                  },
                }
              : {}),
          },
        }
      : {}),
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5, // Allow zooming for accessibility
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [siteConfig, contactData, personSchema, websiteSchema] =
    await Promise.all([
      getSiteConfig(),
      getContactData(),
      getPersonSchema(),
      getWebsiteSchema(),
    ]);

  preload("/fonts/SymbolsNerdFont.woff2", {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  });

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body
        className={`${inter.variable} ${firaCode.variable} font-sans antialiased text-foreground bg-background`}
      >
        <ThemeProvider>
          <Navbar
            title={siteConfig.metadata.title}
            navigation={siteConfig.navigation}
            visibility={siteConfig.visibility}
          />
          {children}
          <Footer
            data={siteConfig.footer}
            contacts={contactData.methods}
            visibility={siteConfig.visibility}
          />
        </ThemeProvider>
        <JsonLd data={[personSchema, websiteSchema]} />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-N92LKQB8QN"
          strategy="lazyOnload"
        />
        <Script id="google-analytics-init" strategy="lazyOnload">
          {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-N92LKQB8QN');`}
        </Script>
      </body>
    </html>
  );
}
