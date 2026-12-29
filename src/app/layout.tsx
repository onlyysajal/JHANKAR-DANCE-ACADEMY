import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans, Syne } from 'next/font/google';
import './globals.css';
import { SITE_CONFIG } from '@/config/site';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { ScrollProgressBar } from '@/components/ui/ScrollProgressBar';

const syne = Syne({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#050507',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: 'Jhankar Dance Academy, Kanpur | Dance • Zumba • Gymnastics',
    template: '%s | Jhankar Dance Academy, Kanpur',
  },
  description:
    'Discover your passion, unleash your energy, and express yourself through Dance, Zumba, and Gymnastics at Jhankar Dance Academy, Sankh Chauraaha, Kanpur.',
  keywords: [
    'Jhankar Dance Academy',
    'Dance Academy Kanpur',
    'Zumba classes Kanpur',
    'Gymnastics Kanpur',
    'Sankh Chauraaha dance academy',
    'jhankar_danceacademy',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    title: 'Jhankar Dance Academy, Kanpur — Feel The Rhythm. Live The Dance.',
    description:
      'Dance, Zumba & Gymnastics at Sankh Chauraaha, Kanpur. Explore classes, watch our movement showcase, and submit an admission enquiry.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jhankar Dance Academy, Kanpur',
    description: 'Dance • Zumba • Gymnastics at Sankh Chauraaha, Kanpur.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'DanceSchool',
  name: SITE_CONFIG.brandName,
  description:
    'Dance, Zumba, and Gymnastics academy located at Sankh Chauraaha, Kanpur, Uttar Pradesh, India.',
  url: SITE_CONFIG.siteUrl,
  logo: `${SITE_CONFIG.siteUrl}/images/jhankar-logo.png`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Sankh Chauraaha',
    addressLocality: 'Kanpur',
    addressRegion: 'Uttar Pradesh',
    addressCountry: 'IN',
  },
  sameAs: [SITE_CONFIG.social.instagramUrl],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Academy Programs',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'Dance' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'Zumba' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'Gymnastics' } },
    ],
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
      className={`${syne.variable} ${plusJakarta.variable} ${cormorant.variable}`}
    >
      <body className="min-h-screen bg-[#050507] text-[#F7F5F2] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ScrollProgressBar />
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
