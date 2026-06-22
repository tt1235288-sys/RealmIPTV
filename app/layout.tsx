import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Poppins, Montserrat } from 'next/font/google';
import './globals.css';
import Header from './components/Header';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import { CONSTANTS } from '@/lib/seo';
import { GoogleAnalytics } from '@next/third-parties/google';

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
});

const montserrat = Montserrat({
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${CONSTANTS.DOMAIN}`),
  title: {
    default: `${CONSTANTS.FOCUS_KEYWORD} - #1 IPTV Service & 4K Streaming | Official`,
    template: `%s | ${CONSTANTS.BRAND_NAME} - Best IPTV Provider`,
  },
  description: `${CONSTANTS.FOCUS_KEYWORD} - Best IPTV provider for sports, movies & entertainment. 4K quality, anti-freeze tech, 99.9% uptime. Official website - Join 20K+ subscribers!`,
  authors: [{ name: `${CONSTANTS.BRAND_NAME} Team` }],
  creator: CONSTANTS.BRAND_NAME,
  publisher: CONSTANTS.BRAND_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: `https://${CONSTANTS.DOMAIN}/`,
  },
  openGraph: {
    title: `${CONSTANTS.FOCUS_KEYWORD} - #1 IPTV Service & 4K Streaming | Official`,
    description: `${CONSTANTS.FOCUS_KEYWORD} - Best IPTV provider for sports, movies & entertainment. 4K quality, anti-freeze tech, 99.9% uptime. Official website - Join 20K+ subscribers!`,
    url: `https://${CONSTANTS.DOMAIN}/`,
    siteName: CONSTANTS.BRAND_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `https://${CONSTANTS.DOMAIN}/img/structer.webp`,
        width: 1200,
        height: 630,
        alt: `${CONSTANTS.FOCUS_KEYWORD} - Premium IPTV Service with 4K Streaming`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${CONSTANTS.FOCUS_KEYWORD} - Best IPTV Service 2026 | Premium 4K Streaming`,
    description: `${CONSTANTS.FOCUS_KEYWORD} - Best IPTV provider for sports, movies & entertainment. 4K quality, anti-freeze tech, 99.9% uptime. Official website - Join 20K+ subscribers!`,
    images: [`https://${CONSTANTS.DOMAIN}/img/structer.webp`],
    creator: `@${CONSTANTS.BRAND_NAME}`,
    site: `@${CONSTANTS.BRAND_NAME}`,
  },
  icons: {
    icon: [
      { url: '/img/favicons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/img/favicons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/img/favicons/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/img/favicons/favicon-64x64.png', sizes: '64x64', type: 'image/png' },
      { url: '/img/favicons/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/img/favicons/favicon-128x128.png', sizes: '128x128', type: 'image/png' },
      { url: '/img/favicons/favicon-256x256.png', sizes: '256x256', type: 'image/png' },
      { url: '/img/favicons/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/img/favicons/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/img/favicons/favicon.ico',
    apple: [
      { url: '/img/favicons/apple-touch-icon-57x57.png', sizes: '57x57', type: 'image/png' },
      { url: '/img/favicons/apple-touch-icon-72x72.png', sizes: '72x72', type: 'image/png' },
      { url: '/img/favicons/apple-touch-icon-114x114.png', sizes: '114x114', type: 'image/png' },
      { url: '/img/favicons/apple-touch-icon-120x120.png', sizes: '120x120', type: 'image/png' },
      { url: '/img/favicons/apple-touch-icon-144x144.png', sizes: '144x144', type: 'image/png' },
      { url: '/img/favicons/apple-touch-icon-152x152.png', sizes: '152x152', type: 'image/png' },
      { url: '/img/favicons/apple-touch-icon-180x180.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      {
        rel: 'mask-icon',
        url: '/img/favicons/safari-pinned-tab.svg',
        color: '#CA1421',
      },
    ],
  },
  manifest: '/img/favicons/site.webmanifest',
  appleWebApp: {
    capable: true,
    title: CONSTANTS.BRAND_NAME,
    statusBarStyle: 'black-translucent',
  },
  other: {
    'msapplication-TileColor': '#1A1A1D',
    'msapplication-TileImage': '/img/favicons/mstile-144x144.png',
    'msapplication-config': '/img/favicons/browserconfig.xml',
  },
  verification: {
    google: 'G-6NR51QZXKL',
  },
  category: 'entertainment',
  keywords: [
    CONSTANTS.FOCUS_KEYWORD,
    'IPTV service',
    'best IPTV provider',
    '4K streaming',
    'live TV streaming',
    'sports PPV',
    'IPTV subscription',
    'premium IPTV',
    'international channels',
    'IPTV 2026',
    'streaming service',
    'cord cutting',
    'live channels',
    'movies on demand',
    'iptv free trial',
    'iptv encoder box',
    '4k iptv encoder',
    'iptv encoder hdmi',
    'marinios iptv',
    'lexonstream iptv'
  ],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#1A1A1D',
};

// Organization Schema
const OrganizationSchema = () => (
  <script
    type="application/ld+json"
    id="organization-schema"
    suppressHydrationWarning
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": CONSTANTS.BRAND_NAME,
        "alternateName": `${CONSTANTS.FOCUS_KEYWORD} IPTV Service`,
        "url": `https://${CONSTANTS.DOMAIN}`,
        "logo": `https://${CONSTANTS.DOMAIN}/img/structer.webp`,
        "image": `https://${CONSTANTS.DOMAIN}/img/structer.webp`,
        "description": `${CONSTANTS.FOCUS_KEYWORD} is the leading IPTV service with 15,000+ live channels and 60,000+ VODs in stunning 4K quality. Experience the best IPTV provider with anti-freeze technology, 99.9% uptime, and 24/7 customer support.`,
        "contactPoint": {
          "@type": "ContactPoint",
          "contactType": "customer support",
          "availableLanguage": ["English"],
          "contactOption": "TollFree"
        },
        "sameAs": [
          "https://twitter.com/realmiptv",
          "https://facebook.com/realmiptv",
          "https://instagram.com/realmiptv",
          "https://t.me/realmiptv"
        ]
      })
    }}
  />
);

// Website Schema
const WebsiteSchema = () => (
  <script
    type="application/ld+json"
    id="website-schema"
    suppressHydrationWarning
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": CONSTANTS.BRAND_NAME,
        "alternateName": `${CONSTANTS.FOCUS_KEYWORD} - Best IPTV Service`,
        "url": `https://${CONSTANTS.DOMAIN}`,
        "description": `${CONSTANTS.FOCUS_KEYWORD} is the leading IPTV service with 15,000+ live channels and 60,000+ VODs in stunning 4K quality. Experience the best IPTV provider with anti-freeze technology, 99.9% uptime, and 24/7 customer support.`,
        "potentialAction": {
          "@type": "SearchAction",
          "target": `https://${CONSTANTS.DOMAIN}/search?q={search_term_string}`,
          "query-input": "required name=search_term_string"
        }
      })
    }}
  />
);

// Product Schema
const ProductSchema = () => (
  <script
    type="application/ld+json"
    id="product-schema"
    suppressHydrationWarning
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Product",
        "name": `${CONSTANTS.BRAND_NAME} Premium Subscription`,
        "image": `https://${CONSTANTS.DOMAIN}/img/structer.webp`,
        "description": `${CONSTANTS.FOCUS_KEYWORD} is the leading IPTV service with 15,000+ live channels and 60,000+ VODs in stunning 4K quality. Experience the best IPTV provider with anti-freeze technology, 99.9% uptime, and 24/7 customer support.`,
        "brand": { 
          "@type": "Brand", 
          "name": CONSTANTS.BRAND_NAME 
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "5000",
          "bestRating": "5",
          "worstRating": "1"
        },
        "offers": [
          { 
            "@type": "Offer", 
            "name": "1 Device - 3 Months", 
            "priceCurrency": "USD", 
            "price": "22.00",
            "priceValidUntil": "2027-12-31",
            "availability": "https://schema.org/OnlineOnly",
            "url": `https://${CONSTANTS.DOMAIN}/pricing`
          },
          { 
            "@type": "Offer", 
            "name": "1 Device - 6 Months", 
            "priceCurrency": "USD", 
            "price": "33.00",
            "priceValidUntil": "2027-12-31",
            "availability": "https://schema.org/OnlineOnly",
            "url": `https://${CONSTANTS.DOMAIN}/pricing`
          },
          { 
            "@type": "Offer", 
            "name": "1 Device - 12 Months", 
            "priceCurrency": "USD", 
            "price": "55.00",
            "priceValidUntil": "2027-12-31",
            "availability": "https://schema.org/OnlineOnly",
            "url": `https://${CONSTANTS.DOMAIN}/pricing`
          },
          { 
            "@type": "Offer", 
            "name": "2 Devices - 3 Months", 
            "priceCurrency": "USD", 
            "price": "45.00",
            "priceValidUntil": "2027-12-31",
            "availability": "https://schema.org/OnlineOnly",
            "url": `https://${CONSTANTS.DOMAIN}/pricing`
          },
          { 
            "@type": "Offer", 
            "name": "2 Devices - 6 Months", 
            "priceCurrency": "USD", 
            "price": "63.00",
            "priceValidUntil": "2027-12-31",
            "availability": "https://schema.org/OnlineOnly",
            "url": `https://${CONSTANTS.DOMAIN}/pricing`
          },
          { 
            "@type": "Offer", 
            "name": "2 Devices - 12 Months", 
            "priceCurrency": "USD", 
            "price": "95.00",
            "priceValidUntil": "2027-12-31",
            "availability": "https://schema.org/OnlineOnly",
            "url": `https://${CONSTANTS.DOMAIN}/pricing`
          },
          { 
            "@type": "Offer", 
            "name": "3 Devices - 3 Months", 
            "priceCurrency": "USD", 
            "price": "55.00",
            "priceValidUntil": "2027-12-31",
            "availability": "https://schema.org/OnlineOnly",
            "url": `https://${CONSTANTS.DOMAIN}/pricing`
          },
          { 
            "@type": "Offer", 
            "name": "3 Devices - 6 Months", 
            "priceCurrency": "USD", 
            "price": "95.00",
            "priceValidUntil": "2027-12-31",
            "availability": "https://schema.org/OnlineOnly",
            "url": `https://${CONSTANTS.DOMAIN}/pricing`
          },
          { 
            "@type": "Offer", 
            "name": "3 Devices - 12 Months", 
            "priceCurrency": "USD", 
            "price": "145.00",
            "priceValidUntil": "2027-12-31",
            "availability": "https://schema.org/OnlineOnly",
            "url": `https://${CONSTANTS.DOMAIN}/pricing`
          }
        ]
      })
    }}
  />
);

// Service Schema
const ServiceSchema = () => (
  <script
    type="application/ld+json"
    id="service-schema"
    suppressHydrationWarning
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Service",
        "name": `${CONSTANTS.BRAND_NAME} IPTV Subscription`,
        "alternateName": CONSTANTS.FOCUS_KEYWORD,
        "serviceType": "IPTV Subscription",
        "provider": {
          "@type": "Organization",
          "name": CONSTANTS.BRAND_NAME
        },
        "description": `${CONSTANTS.FOCUS_KEYWORD} is the leading IPTV service with 15,000+ live channels and 60,000+ VODs in stunning 4K quality. Experience the best IPTV provider with anti-freeze technology, 99.9% uptime, and 24/7 customer support.`,
        "areaServed": "Worldwide",
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Subscription Plans",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "1 Device - 3 Months"
              },
              "price": "22",
              "priceCurrency": "USD"
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "1 Device - 6 Months"
              },
              "price": "33",
              "priceCurrency": "USD"
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "1 Device - 12 Months"
              },
              "price": "55",
              "priceCurrency": "USD"
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "2 Devices - 3 Months"
              },
              "price": "45",
              "priceCurrency": "USD"
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "2 Devices - 6 Months"
              },
              "price": "63",
              "priceCurrency": "USD"
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "2 Devices - 12 Months"
              },
              "price": "95",
              "priceCurrency": "USD"
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "3 Devices - 3 Months"
              },
              "price": "55",
              "priceCurrency": "USD"
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "3 Devices - 6 Months"
              },
              "price": "95",
              "priceCurrency": "USD"
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "3 Devices - 12 Months"
              },
              "price": "145",
              "priceCurrency": "USD"
            }
          ]
        }
      })
    }}
  />
);

// FAQ Schema
const FAQSchema = () => (
  <script
    type="application/ld+json"
    id="faq-schema"
    suppressHydrationWarning
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is IPTV?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "IPTV (Internet Protocol Television) delivers television content over the internet instead of traditional cable or satellite. ${CONSTANTS.FOCUS_KEYWORD} provides a premium IPTV service with 15,000+ live channels, 60,000+ VODs, and 4K streaming quality."
            }
          },
          {
            "@type": "Question",
            "name": "What is the best IPTV service?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "${CONSTANTS.FOCUS_KEYWORD} is widely regarded as the best IPTV service, offering exceptional 4K streaming quality, 15,000+ live channels, 60,000+ movies and series, anti-freeze technology, 99.9% uptime, and 24/7 customer support."
            }
          },
          {
            "@type": "Question",
            "name": "What is the best IPTV?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The best IPTV is ${CONSTANTS.FOCUS_KEYWORD}, which combines massive content selection, reliable streaming with anti-freeze technology, 4K quality, and affordable multi-device pricing starting at just $22 for 3 months."
            }
          },
          {
            "@type": "Question",
            "name": "Which IPTV is the best?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "${CONSTANTS.FOCUS_KEYWORD} stands out as the best IPTV provider, trusted by thousands of subscribers worldwide. It offers superior 4K streaming, 15,000+ channels, 60,000+ VODs, anti-freeze technology, and round-the-clock customer support."
            }
          },
          {
            "@type": "Question",
            "name": "How does IPTV work?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "IPTV works by streaming television content over your internet connection. ${CONSTANTS.FOCUS_KEYWORD} uses advanced servers and anti-freeze technology to deliver smooth, buffer-free 4K streaming to all your devices, including Smart TVs, Firestick, Android, iOS, and more."
            }
          },
          {
            "@type": "Question",
            "name": "How do I set up IPTV?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Setting up ${CONSTANTS.FOCUS_KEYWORD} is easy: 1) Choose your subscription plan, 2) Receive your activation details via email, 3) Download our recommended app on your device, 4) Enter your credentials, and start watching instantly with our step-by-step setup guides."
            }
          }
        ]
      })
    }}
  />
);

// WebPage Schema
const WebPageSchema = () => (
  <script
    type="application/ld+json"
    id="webpage-schema"
    suppressHydrationWarning
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": `${CONSTANTS.FOCUS_KEYWORD} - Best IPTV Service 2026`,
        "description": `${CONSTANTS.FOCUS_KEYWORD} is the leading IPTV service with 15,000+ live channels and 60,000+ VODs in stunning 4K quality. Experience the best IPTV provider with anti-freeze technology, 99.9% uptime, and 24/7 customer support.`,
        "url": `https://${CONSTANTS.DOMAIN}/`,
        "primaryImageOfPage": {
          "@type": "ImageObject",
          "url": `https://${CONSTANTS.DOMAIN}/img/structer.webp`,
          "width": "1200",
          "height": "630"
        }
      })
    }}
  />
);

// Article Schema
const ArticleSchema = () => (
  <script
    type="application/ld+json"
    id="article-schema"
    suppressHydrationWarning
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": `${CONSTANTS.FOCUS_KEYWORD} - Best IPTV Service 2026 | 4K Streaming`,
        "image": [
          `https://${CONSTANTS.DOMAIN}/img/structer.webp`
        ],
        "datePublished": "2026-01-01T00:00:00+00:00",
        "dateModified": new Date().toISOString(),
        "author": {
          "@type": "Person",
          "name": `${CONSTANTS.BRAND_NAME} Team`
        },
        "publisher": {
          "@type": "Organization",
          "name": CONSTANTS.BRAND_NAME,
          "logo": {
            "@type": "ImageObject",
            "url": `https://${CONSTANTS.DOMAIN}/img/structer.webp`
          }
        }
      })
    }}
  />
);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="theme-color" content="#1A1A1D" />
        <meta name="thumbnail" content={`https://${CONSTANTS.DOMAIN}/img/structer.webp`} />
      </head>
      <body 
        className={`${poppins.className} ${montserrat.variable} antialiased min-h-screen bg-[#1A1A1D] text-[#F1E8DB]`} 
        suppressHydrationWarning
      >
        {/* JSON-LD Schemas */}
        <OrganizationSchema />
        <WebsiteSchema />
        <ProductSchema />
        <ServiceSchema />
        <FAQSchema />
        <WebPageSchema />
        <ArticleSchema />

        <Header />
        {children}
        <Footer />

        {/* Google Analytics - Using @next/third-parties/google */}
        <GoogleAnalytics gaId="G-6NR51QZXKL" />
        
        <FloatingWhatsApp />
      </body>
    </html>
  );
}