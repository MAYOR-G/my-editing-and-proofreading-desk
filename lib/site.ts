import type { Metadata } from "next";
import {
  BRAND_NAME,
  CAPTERRA_URL,
  COMPANY_ADDRESS,
  COMPANY_OFFICES,
  COMPANY_PHONE,
  COMPANY_PHONE_TEL,
  CRUNCHBASE_URL,
  FACEBOOK_URL,
  G2_URL,
  GITHUB_URL,
  GOOGLE_BUSINESS_PROFILE_URL,
  GOOGLE_REVIEW_URL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  PRODUCT_HUNT_URL,
  SUPPORT_EMAIL,
  TRUSTPILOT_URL,
} from "@/lib/contact-info";
import { SERVICE_OPTIONS, STANDARD_EDITORIAL_RATE } from "@/lib/pricing";
import { seoServicePages } from "@/lib/seo-service-pages";

export const PRODUCTION_SITE_URL = "https://www.editandproofread.com";
export const SITE_LAST_MODIFIED = "2026-12-03";

function normalizePath(path = "/") {
  if (!path || path === "/") return "/";
  return path.startsWith("/") ? path : `/${path}`;
}

export const siteConfig = {
  siteName: BRAND_NAME,
  siteUrl: PRODUCTION_SITE_URL,
  defaultTitle: "Professional Editing & Proofreading Services | Human Editors",
  defaultDescription:
    "Human editing, proofreading, formatting, and document review for academic, business, author, and professional writing. Secure upload and clear pricing.",
  defaultOgImage: "/assets/og-image.jpg",
  defaultOgImageAlt: `${BRAND_NAME} professional editing and proofreading services`,
  contactEmail: SUPPORT_EMAIL,
  contactPhone: COMPANY_PHONE,
  contactPhoneTel: COMPANY_PHONE_TEL,
  address: COMPANY_ADDRESS,
  offices: COMPANY_OFFICES,
  // Ready for official directory and profile verification URLs (G2, Capterra, Crunchbase, Product Hunt, GitHub, etc.)
  socialLinks: [
    FACEBOOK_URL,
    INSTAGRAM_URL,
    GOOGLE_BUSINESS_PROFILE_URL,
    GOOGLE_REVIEW_URL,
    TRUSTPILOT_URL,
    LINKEDIN_URL,
    G2_URL,
    CAPTERRA_URL,
    CRUNCHBASE_URL,
    PRODUCT_HUNT_URL,
    GITHUB_URL,
  ].filter(Boolean),
};

export const siteAuthor = {
  name: "My Editing and Proofreading Desk",
  description:
    "Human editors and proofreaders reviewing academic, business, manuscript, application, and professional documents.",
};

const serviceOfferCatalog = SERVICE_OPTIONS.map((service) => ({
  "@type": "Offer",
  name: service.label,
  description: service.note,
  priceCurrency: "USD",
  availability: "https://schema.org/InStock",
  url: absoluteUrl("/pricing"),
  priceSpecification: "fixedPrice" in service && service.fixedPrice
    ? {
        "@type": "UnitPriceSpecification",
        price: service.fixedPrice,
        priceCurrency: "USD",
        unitText: "project",
      }
    : {
        "@type": "UnitPriceSpecification",
        price: service.rate,
        priceCurrency: "USD",
        unitText: "word",
      },
}));

export function absoluteUrl(path = "/") {
  const normalizedPath = normalizePath(path);
  return normalizedPath === "/" ? siteConfig.siteUrl : `${siteConfig.siteUrl}${normalizedPath}`;
}

export function assetUrl(path: string) {
  return `${siteConfig.siteUrl}${normalizePath(path)}`;
}

type PageMetadataInput = {
  title: string;
  description: string;
  path?: string;
  canonicalPath?: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  noIndex?: boolean;
};

export function buildPageMetadata({
  title,
  description,
  path = "/",
  canonicalPath,
  image = siteConfig.defaultOgImage,
  imageAlt = siteConfig.defaultOgImageAlt,
  type = "website",
  noIndex = false,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const canonicalUrl = absoluteUrl(canonicalPath ?? path);
  const imageUrl = assetUrl(image);

  return {
    title,
    description,
    metadataBase: new URL(siteConfig.siteUrl),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.siteName,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt,
          type: image.toLowerCase().endsWith(".png")
            ? "image/png"
            : image.toLowerCase().endsWith(".webp")
              ? "image/webp"
              : "image/jpeg",
        },
      ],
      locale: "en_US",
      type,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
    },
  };
}

export function organizationJsonLd() {
  const officePostalAddresses = siteConfig.offices.map((office) => ({
    "@type": "PostalAddress",
    name: office.name,
    streetAddress: office.streetAddress,
    addressLocality: office.city,
    addressRegion: office.region,
    postalCode: office.postalCode,
    addressCountry: office.countryCode,
  }));

  const organization: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.siteUrl}/#organization`,
    name: siteConfig.siteName,
    url: siteConfig.siteUrl,
    logo: assetUrl("/assets/logo.png"),
    email: "support@business.editandproofread.com",
    telephone: "+1-408-872-8603",
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "support@business.editandproofread.com",
        telephone: "+1-408-872-8603",
        availableLanguage: ["English"],
        areaServed: ["Worldwide", "US", "GB", "CA", "AE", "NG", "CN", "AU", "EU"],
      },
      {
        "@type": "ContactPoint",
        contactType: "editorial desk",
        email: "support@business.editandproofread.com",
        telephone: "+1-408-872-8603",
        availableLanguage: ["English"],
        areaServed: ["United Kingdom", "United States", "Canada", "United Arab Emirates", "Nigeria", "China", "Worldwide"],
      },
    ],
    address: officePostalAddresses[0],
    location: officePostalAddresses,
    department: siteConfig.offices.map((office) => ({
      "@type": "ProfessionalService",
      name: `${siteConfig.siteName} - ${office.name}`,
      url: `${siteConfig.siteUrl}/contact`,
      address: {
        "@type": "PostalAddress",
        streetAddress: office.streetAddress,
        addressLocality: office.city,
        addressRegion: office.region,
        postalCode: office.postalCode,
        addressCountry: office.countryCode,
      },
      areaServed: office.country,
      telephone: office.phoneTel || siteConfig.contactPhoneTel,
      email: office.email,
    })),
    areaServed: [
      "Worldwide",
      "United States",
      "United Kingdom",
      "Canada",
      "United Arab Emirates",
      "Nigeria",
      "China",
      "Australia",
      "Europe",
      "Asia",
    ],
    knowsAbout: [
      "Professional editing",
      "Professional proofreading",
      "Academic proofreading",
      "Dissertation proofreading",
      "Thesis editing",
      "Manuscript editing",
      "Business proofreading",
      "Document formatting",
      "Translation review",
      "British English editing (UK)",
      "American English editing (US)",
      "Canadian English editing (CA)",
      "International ESL academic editing",
      "SCI journal manuscript proofreading",
    ],
  };

  organization.sameAs = siteConfig.socialLinks;

  return organization;
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.siteUrl}/#website`,
    name: siteConfig.siteName,
    url: siteConfig.siteUrl,
    publisher: {
      "@id": `${siteConfig.siteUrl}/#organization`,
    },
    inLanguage: "en-US",
  };
}

export function siteNavigationJsonLd() {
  const primaryLinks = [
    { name: "Services", path: "/services" },
    { name: "Pricing", path: "/pricing" },
    { name: "Submit Document", path: "/submit" },
    { name: "AI Editing Tool", path: "/ai-editing-tool" },
    { name: "Editors", path: "/editors" },
    { name: "Blog", path: "/blog" },
    { name: "FAQ", path: "/faq" },
    { name: "Contact", path: "/contact" },
    ...seoServicePages.map((service) => ({
      name: service.name,
      path: `/${service.slug}`,
    })),
  ];

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${siteConfig.siteUrl}/#site-navigation`,
    name: "Primary site navigation",
    itemListElement: primaryLinks.map((item, index) => ({
      "@type": "SiteNavigationElement",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}

export function editorialTeamJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.siteUrl}/#editorial-team`,
    name: siteAuthor.name,
    description: siteAuthor.description,
    parentOrganization: {
      "@id": `${siteConfig.siteUrl}/#organization`,
    },
    knowsAbout: [
      "Editing",
      "Proofreading",
      "Academic writing",
      "Business writing",
      "Manuscript preparation",
      "Document formatting",
    ],
  };
}

export function webPageJsonLd(page: {
  path: string;
  name: string;
  description: string;
  dateModified?: string;
  isPartOf?: string;
}) {
  const url = absoluteUrl(page.path);

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.name,
    description: page.description,
    inLanguage: "en-US",
    dateModified: page.dateModified ?? SITE_LAST_MODIFIED,
    isPartOf: {
      "@id": page.isPartOf ?? `${siteConfig.siteUrl}/#website`,
    },
    publisher: {
      "@id": `${siteConfig.siteUrl}/#organization`,
    },
  };
}

export function professionalServiceJsonLd() {
  const officePostalAddresses = siteConfig.offices.map((office) => ({
    "@type": "PostalAddress",
    name: office.name,
    streetAddress: office.streetAddress,
    addressLocality: office.city,
    addressRegion: office.region,
    postalCode: office.postalCode,
    addressCountry: office.countryCode,
  }));

  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteConfig.siteUrl}/#professional-service`,
    name: siteConfig.siteName,
    url: siteConfig.siteUrl,
    image: assetUrl(siteConfig.defaultOgImage),
    description: siteConfig.defaultDescription,
    provider: {
      "@id": `${siteConfig.siteUrl}/#organization`,
    },
    address: officePostalAddresses[0],
    location: officePostalAddresses,
    priceRange: "$$",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Editing and proofreading service options",
      itemListElement: serviceOfferCatalog,
    },
    areaServed: [
      "Worldwide",
      "United States",
      "United Kingdom",
      "Canada",
      "United Arab Emirates",
      "Nigeria",
      "China",
      "Australia",
      "Europe",
      "Asia",
    ],
    serviceType: [
      "Professional editing services",
      "Professional proofreading services",
      "Academic proofreading",
      "Business proofreading",
      "Manuscript editing",
      "Document formatting",
      "Translation review",
      "UK & British English proofreading",
      "US academic editing",
      "ESL journal editing",
    ],
    email: siteConfig.contactEmail,
    telephone: siteConfig.contactPhoneTel,
  };
}

export function serviceJsonLd(service: {
  name: string;
  description: string;
  slug: string;
  path?: string;
  serviceType?: string;
  rate?: number;
}) {
  const path = service.path ?? `/services/${service.slug}`;
  const unitPrice = service.rate ?? STANDARD_EDITORIAL_RATE;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name: service.name,
    description: service.description,
    serviceType: service.serviceType ?? service.name,
    url: absoluteUrl(path),
    provider: {
      "@id": `${siteConfig.siteUrl}/#organization`,
    },
    areaServed: "Worldwide",
    mainEntityOfPage: absoluteUrl(path),
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: unitPrice,
      availability: "https://schema.org/InStock",
      url: absoluteUrl("/pricing"),
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: unitPrice,
        priceCurrency: "USD",
        unitText: "word",
      },
    },
  };
}

export function webApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${siteConfig.siteUrl}/ai-editing-tool#webapp`,
    name: "Free AI Grammar Checker and Editing Assistant",
    url: `${siteConfig.siteUrl}/ai-editing-tool`,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    description: "Paste or upload your draft for a free first-pass grammar and clarity check (up to 1,000 words), or request a free 300-word human sample edit when the document matters.",
    offers: {
      "@type": "Offer",
      name: "Free 1,000-Word AI First-Pass Trial & Free 300-Word Human Sample Edit",
      description: "Complimentary browser-based grammar and clarity first pass up to 1,000 words, plus optional free 300-word human editorial sample.",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: `${siteConfig.siteUrl}/ai-editing-tool`,
    },
    provider: {
      "@id": `${siteConfig.siteUrl}/#organization`,
    },
  };
}

export function blogPostingJsonLd(post: {
  title: string;
  excerpt: string;
  slug: string;
  author: string;
  reviewer?: string;
  editorialDesk?: string;
  styleStandards?: string[];
  datePublished: string;
  dateUpdated: string;
  heroImage: string;
  heroImageAlt: string;
  category?: string;
  body?: Array<{ heading: string; paragraphs: unknown[]; bullets?: unknown[]; numberedSteps?: unknown[] }>;
  faq?: Array<{ question: string; answer: string }>;
  metaDescription?: string;
}) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  function flattenText(node: unknown): string {
    if (!node) return "";
    if (typeof node === "string") return node;
    if (Array.isArray(node)) return node.map(flattenText).join(" ");
    if (typeof node === "object" && "text" in node && typeof (node as { text: unknown }).text === "string") {
      return (node as { text: string }).text;
    }
    return "";
  }

  const textBlocks = post.body?.flatMap((section: Record<string, unknown>) => [
    section.heading,
    flattenText(section.paragraphs),
    flattenText(section.bullets),
    flattenText(section.numberedSteps),
    section.callout ? flattenText([((section.callout as Record<string, unknown>).title), ((section.callout as Record<string, unknown>).text)]) : "",
    section.checklist ? flattenText([((section.checklist as Record<string, unknown>).title), ((section.checklist as Record<string, unknown>).items)]) : "",
    section.table ? flattenText([((section.table as Record<string, unknown>).headers), ((section.table as Record<string, unknown>).rows)]) : "",
    section.trackedChanges ? flattenText(Object.values(section.trackedChanges as Record<string, unknown>)) : "",
  ]) ?? [];
  const wordCount = textBlocks
    .map((block) => typeof block === "string" ? block : "")
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const slugTopic = post.slug.replace(/-/g, " ");
  const keywordSet = Array.from(
    new Set(
      [
        post.category,
        slugTopic,
        ...(post.styleStandards ?? []),
        "human editing",
        "proofreading",
      ].filter((value): value is string => Boolean(value))
    )
  );

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.metaDescription || post.excerpt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
    },
    url,
    image: {
      "@type": "ImageObject",
      url: assetUrl(post.heroImage),
      caption: post.heroImageAlt,
    },
    datePublished: post.datePublished,
    dateModified: post.dateUpdated,
    articleSection: post.category,
    keywords: keywordSet,
    wordCount: wordCount > 0 ? wordCount : undefined,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "article h2", "article section > div > p:first-child"],
    },
    author: {
      "@type": "Organization",
      "@id": `${siteConfig.siteUrl}/#organization`,
      name: post.author || "My Editing and Proofreading Desk",
      url: `${siteConfig.siteUrl}/editors`,
    },
    ...(post.reviewer || post.editorialDesk
      ? {
          reviewedBy: {
            "@type": "Organization",
            name: post.reviewer || post.editorialDesk,
            url: `${siteConfig.siteUrl}/editors`,
            parentOrganization: {
              "@id": `${siteConfig.siteUrl}/#organization`,
            },
          },
        }
      : {}),
    publisher: {
      "@type": "Organization",
      "@id": `${siteConfig.siteUrl}/#organization`,
      name: "My Editing and Proofreading Desk",
      url: siteConfig.siteUrl,
      logo: {
        "@type": "ImageObject",
        url: assetUrl("/assets/logo.png"),
      },
    },
    inLanguage: "en-US",
  };
}

export function blogCollectionJsonLd(posts: Array<{ title: string; slug: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${absoluteUrl("/blog")}#collection`,
    name: "Editing and Proofreading Guides",
    url: absoluteUrl("/blog"),
    isPartOf: { "@id": `${siteConfig.siteUrl}/#website` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: post.title,
        url: absoluteUrl(`/blog/${post.slug}`),
      })),
    },
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqPageJsonLd(items: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function jsonLdScript(data: unknown) {
  return {
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  };
}
