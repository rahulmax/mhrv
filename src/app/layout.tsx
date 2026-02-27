import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://instaphos.com'),
  title: {
    default: 'InstaPhos | Instant Phosphating for Powder Coating',
    template: '%s | InstaPhos',
  },
  description:
    "InstaPhos by MHRV Enterprises — India's leading 3-in-1 phosphating solution for powder coating. Degreases, derusts, and phosphates in a single step. Zero effluents, cold process, IS 101 compliant.",
  keywords: [
    'phosphating',
    'powder coating',
    'metal pretreatment',
    '3-in-1 phosphating',
    'InstaPhos',
    'MHRV Enterprises',
    'zinc phosphate',
    'degreaser',
    'deruster',
    'cold phosphating',
    'phosphating chemical',
    'surface treatment',
    'Kannur Kerala',
  ],
  authors: [{ name: 'MHRV Enterprises' }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'InstaPhos',
    title: 'InstaPhos | Instant Phosphating for Powder Coating',
    description:
      "India's leading 3-in-1 phosphating solution. Degreases, derusts, and phosphates in a single step.",
  },
  twitter: {
    card: 'summary_large_image',
    title: 'InstaPhos | Instant Phosphating for Powder Coating',
    description:
      "India's leading 3-in-1 phosphating solution for powder coating.",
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "MHRV Enterprises - InstaPhos",
    description:
      "Manufacturer of InstaPhos phosphating chemicals for powder coating, spray painting, and metal pretreatment",
    url: "https://instaphos.com",
    telephone: "+914902336999",
    email: "mhrv.ent@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "III/185 Siva Temple Road, Aniyaram",
      addressLocality: "Kannur",
      addressRegion: "Kerala",
      postalCode: "670672",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 11.748,
      longitude: 75.489,
    },
    brand: {
      "@type": "Brand",
      name: "InstaPhos",
    },
  };

  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-accent focus:text-white focus:font-bold focus:px-4 focus:py-2 focus:rounded-lg focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-light"
        >
          Skip to content
        </a>
        <Navbar />
        {children}
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
