import {
  BRAND_NAME,
  CONTACT_EMAIL,
  INSTAGRAM_URL,
  OG_URL,
  SITE_DESCRIPTION,
  SITE_URL,
  canonicalUrl,
} from "@/constant";
import {
  FITNESS_FEATURES,
  type FeatureFaq,
  type FitnessFeature,
} from "@/lib/features";

export const organizationId = `${SITE_URL}/#organization`;
export const websiteId = `${SITE_URL}/#website`;
export const appId = `${SITE_URL}/#app`;

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: BRAND_NAME,
    alternateName: "AiMate",
    url: SITE_URL,
    logo: `${SITE_URL}/icons/icon-512.png`,
    email: CONTACT_EMAIL,
    sameAs: [INSTAGRAM_URL],
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    name: BRAND_NAME,
    alternateName: "AiMate",
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    inLanguage: "en",
    publisher: { "@id": organizationId },
  };
}

export function softwareApplicationSchema(screenshotUrls: string[] = []) {
  return {
    "@type": "SoftwareApplication",
    "@id": appId,
    name: BRAND_NAME,
    alternateName: "AiMate",
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    applicationCategory: "HealthApplication",
    operatingSystem: "Android, iOS",
    browserRequirements: "Requires JavaScript",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      url: `${SITE_URL}/#download`,
      availability: "https://schema.org/PreOrder",
    },
    featureList: FITNESS_FEATURES.map((f) => f.name).join(", "),
    isPartOf: { "@id": websiteId },
    publisher: { "@id": organizationId },
    ...(screenshotUrls.length ? { screenshot: screenshotUrls } : {}),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: FeatureFaq[]) {
  const seen = new Set<string>();
  const mainEntity = faqs
    .map((f) => ({ question: f.question.trim(), answer: f.answer.trim() }))
    .filter((f) => {
      const key = f.question.toLowerCase();
      if (!f.question || !f.answer || seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    }));
  if (!mainEntity.length) return null;
  return { "@type": "FAQPage", mainEntity };
}

export function featurePageSchema(
  feature: FitnessFeature,
  screenshotUrls: string[] = []
) {
  const pageUrl = canonicalUrl(`/features/${feature.slug}`);
  return [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: `${feature.heading} | AiMate Fitness`,
      description: feature.seoDescription,
      inLanguage: "en",
      isPartOf: { "@id": websiteId },
      about: { "@id": appId },
      primaryImageOfPage: OG_URL,
    },
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Features", path: "/features" },
      { name: feature.name, path: `/features/${feature.slug}` },
    ]),
    softwareApplicationSchema(screenshotUrls),
    faqSchema(feature.faqs),
  ].filter(Boolean);
}

export function homePageSchema(
  faqs: FeatureFaq[],
  screenshotUrls: string[] = []
) {
  return [
    websiteSchema(),
    organizationSchema(),
    softwareApplicationSchema(screenshotUrls),
    faqSchema(faqs),
  ].filter(Boolean);
}

/** Flatten Sanity Portable Text blocks to plain text for FAQ structured data. */
export function portableTextToPlain(content: unknown): string {
  if (!Array.isArray(content)) return "";
  return content
    .map((block: any) => {
      const children = Array.isArray(block?.children) ? block.children : [];
      return children
        .map((c: any) => (typeof c?.text === "string" ? c.text : ""))
        .join("");
    })
    .join("\n")
    .replace(/\s+/g, " ")
    .trim();
}
