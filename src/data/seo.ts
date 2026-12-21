import { contact } from "./contact";
import type { Service } from "./services";

export type JsonLdData = Record<string, unknown>;

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export const seo = {
  siteName: "NV Mont",
  siteUrl: "https://nv-mont-site.madebymm.workers.dev/",
  locale: "sr_RS",
  defaultTitle: "NV Mont | Vaša želja, naša briga.",
  defaultDescription:
    "PVC stolarija, aluminijumske i metalne ograde, kapije, nadstrešnice i čelične konstrukcije. Smederevska Palanka i cela Srbija.",
  defaultOgImage: "/og/nv-mont-og.jpg",
  defaultOgImageAlt:
    "NV Mont — PVC stolarija, ograde, kapije, nadstrešnice i čelične konstrukcije",
} as const;

export const businessInfo = {
  name: seo.siteName,
  url: seo.siteUrl,
  telephone: contact.phoneLink.replace(/^tel:/, ""),
  email: "stankicnikola05@gmail.com",
  address: {
    addressLocality: "Smederevska Palanka",
    addressCountry: "RS",
  },
  areaServed: "Srbija",
  sameAs: [contact.instagramLink],
} as const;

const BUSINESS_ID = `${seo.siteUrl}/#business`;
const WEBSITE_ID = `${seo.siteUrl}/#website`;

export function toAbsoluteUrl(path: string): string {
  const normalized = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}/`;
  return `${seo.siteUrl}${normalized}`;
}

export function buildBusinessSchema(): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": BUSINESS_ID,
    name: businessInfo.name,
    url: toAbsoluteUrl("/"),
    image: `${seo.siteUrl}${seo.defaultOgImage}`,
    telephone: businessInfo.telephone,
    email: businessInfo.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: businessInfo.address.addressLocality,
      addressCountry: businessInfo.address.addressCountry,
    },
    areaServed: {
      "@type": "Country",
      name: businessInfo.areaServed,
    },
    sameAs: [...businessInfo.sameAs],
  };
}

export function buildWebSiteSchema(): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: seo.siteName,
    url: toAbsoluteUrl("/"),
    inLanguage: "sr-Latn",
    publisher: {
      "@id": BUSINESS_ID,
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildCollectionPageSchema(
  title: string,
  description: string,
  url: string,
): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url,
    isPartOf: {
      "@id": WEBSITE_ID,
    },
    about: {
      "@id": BUSINESS_ID,
    },
  };
}

export function buildContactPageSchema(
  title: string,
  description: string,
  url: string,
): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: title,
    description,
    url,
    isPartOf: {
      "@id": WEBSITE_ID,
    },
    mainEntity: {
      "@id": BUSINESS_ID,
    },
  };
}

export function buildServiceSchema(
  service: Pick<Service, "title" | "seoDescription" | "path" | "categories">,
): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seoDescription,
    url: toAbsoluteUrl(service.path),
    provider: {
      "@id": BUSINESS_ID,
    },
    areaServed: {
      "@type": "Country",
      name: businessInfo.areaServed,
    },
    serviceType: service.categories.map((category) => category.name),
  };
}
