import type { Product } from "./products";

const SITE_URL = "https://ridhikaexim.com";
const SITE_NAME = "Ridhika Exim Ventures";

export function generateProductJsonLd(product: Product): string {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: `${SITE_URL}${product.imagePath}`,
    category: product.category,
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
    },
    manufacturer: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "USD",
      price: "0",
      priceValidUntil: "2025-12-31",
      seller: {
        "@type": "Organization",
        name: SITE_NAME,
      },
    },
  };
  return JSON.stringify(jsonLd);
}

export function generateOrganizationJsonLd(): string {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    description:
      "Premium agricultural, herbal, and sustainable products exporter from India. Supplying Aloe Vera, herbal powders, spices, pulses, and cocopeat products to global markets.",
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
      addressRegion: "India",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Sales",
      availableLanguage: ["English", "Hindi"],
    },
    sameAs: [],
  };
  return JSON.stringify(jsonLd);
}

export const siteMetadata = {
  url: SITE_URL,
  name: SITE_NAME,
  description:
    "Premium agricultural, herbal, and sustainable products exporter from India. Supplying Aloe Vera products, herbal powders, spices, pulses, and cocopeat solutions to global markets.",
};
