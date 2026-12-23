import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import { SITE_OG_IMAGE } from "@/lib/seo-metadata";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bettaxcalc.com"),
  title: {
    default: "Free Sports Betting Tax Calculator 2026 | 50 States",
    template: "%s | BetTaxCalc",
  },
  description:
    "Free 2026 sports betting tax calculator for 2027 filing. Instant federal and state estimates, including the 90% loss cap and $2,000 W-2G rules.",
  keywords: [
    "sports betting tax calculator",
    "gambling winnings tax calculator",
    "sports betting taxes 2026",
    "OBBBA gambling loss deduction",
    "phantom income gambling",
    "W-2G threshold 2026",
    "gambling tax by state",
    "parlay tax calculator",
  ],
  authors: [{ name: "BetTaxCalc" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "BetTaxCalc",
    title: "Free Sports Betting Tax Calculator 2026 | 50 States",
    description:
      "Free 2026 sports betting tax calculator for 2027 filing. Instant federal and state estimates, including the 90% loss cap and $2,000 W-2G rules.",
    images: [SITE_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Sports Betting Tax Calculator 2026 | 50 States",
    description:
      "Free 2026 sports betting tax calculator for 2027 filing. Instant federal and state estimates, including the 90% loss cap and $2,000 W-2G rules.",
  },
  alternates: {
    canonical: './',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <head>
        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "BetTaxCalc",
              url: "https://bettaxcalc.com",
              description:
                "Free sports betting tax calculators for all 50 US states. Updated for 2026 tax law changes.",
              foundingDate: "2026",
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white antialiased">
        {/* Google tag (gtag.js) - GA4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-RBJ67L6QQT"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-RBJ67L6QQT');
          `}
        </Script>
        {/* Google AdSense */}
        <Script
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6848158488842300"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        {/* Skip navigation for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
