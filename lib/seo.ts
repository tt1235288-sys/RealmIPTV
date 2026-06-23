import { Metadata } from 'next';

const DOMAIN = 'realmiptv.best';
const FOCUS_KEYWORD = 'RealMIPTV';
const BRAND_NAME = 'RealMIPTV';

export const generateSEOMetadata = (pageName: string, description?: string): Metadata => {
  return {
    title: `${pageName} | ${BRAND_NAME} - Best IPTV Provider 2026`,
    description: description || `Unlock premium channels and 4K streaming with ${BRAND_NAME}. Experience the ultimate ${FOCUS_KEYWORD} network layout setup today.`,
    metadataBase: new URL(`https://${DOMAIN}`),
    alternates: {
      canonical: '/',
    },
    openGraph: {
      title: `${pageName} | ${BRAND_NAME} - Best IPTV Provider 2026`,
      description: description || `Experience the best ${FOCUS_KEYWORD} streaming network parameters with ${BRAND_NAME}.`,
      url: `https://${DOMAIN}`,
      siteName: BRAND_NAME,
      locale: 'en_US',
      type: 'website',
    },
  };
};

export const CONSTANTS = {
  DOMAIN,
  FOCUS_KEYWORD,
  BRAND_NAME,
};