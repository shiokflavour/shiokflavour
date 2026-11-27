import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.shiokflavour.com"),
  title: "ShiokFlavour | Discover Singapore's Best Hawker & Restaurant Food",
  description:
    "Your guide to the best hawker centres and restaurants across Singapore. Search by location or craving and plan your next flavour trail.",
  verification: {
    google: "10wYpw1tywOGUIfW8qkrKZbhBn0RmZcIFfHtNfNL4Ig",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://www.shiokflavour.com/#org",
                  name: "ShiokFlavour",
                  url: "https://www.shiokflavour.com",
                  logo: "https://www.shiokflavour.com/images/logo.png",
                  description:
                    "An independent guide to Singapore's UNESCO-recognised hawker food heritage: hawker centres, dishes, opening hours and how to order.",
                  areaServed: "Singapore",
                },
                {
                  "@type": "WebSite",
                  "@id": "https://www.shiokflavour.com/#website",
                  name: "ShiokFlavour",
                  url: "https://www.shiokflavour.com",
                  inLanguage: "en-SG",
                  publisher: { "@id": "https://www.shiokflavour.com/#org" },
                },
              ],
            }),
          }}
        />
        <meta
          name="google-site-verification"
          content="hOrmAuFgbn4LT9H61eIJYNJi2sDlszQbEp-RaeBX6U0"
        />
        <Script
          id="microsoft-clarity"
          strategy="afterInteractive"
          src="https://www.clarity.ms/tag/wbl5txhxms"
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-ZHCGRS70VN"
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-ZHCGRS70VN');
`,
          }}
        />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9032910149204767"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        {/* Travelpayouts Drive (affiliate links for tours and travel bookings) */}
        <Script
          id="travelpayouts-drive"
          src="https://tp-em.com/NTg0ODUw.js?t=584850"
          strategy="afterInteractive"
          data-cmp-ab="2"
        />
      </head>
      <body className="min-h-full flex flex-col bg-sf-bg text-sf-cream">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
