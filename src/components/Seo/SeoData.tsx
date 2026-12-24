import { NextSeo } from "next-seo";

import {
  OG_URL,
  SITE_KEYWORDS,
  TWITTER_HANDLE,
  canonicalUrl,
  withBrandDescription,
  withBrandTitle,
} from "@/constant";

type SeoDataProps = {
  seoTitle?: string;
  seoDescription?: string;
  url: string;
  metaImage?: string;
  metaImageAlt?: string;
  ogType?: string;
  publishDate?: string;
  keywords?: string[];
  noindex?: boolean;
  nofollow?: boolean;
};

/**
 * next-seo applies the "%s | AiMate Fitness" template from BaseSeo, so strip
 * any existing brand phrase before handing the title over — otherwise the
 * brand would appear twice. The rendered <title> always ends with the full
 * brand phrase "AiMate Fitness".
 */
function toTemplateTitle(title: string): string {
  const stripped = title
    .replace(/\baimate fitness\b\s*[|—–-]\s*/gi, "")
    .replace(/[|—–-]\s*\baimate fitness\b/gi, "")
    .replace(/\baimate fitness\b/gi, "")
    .replace(/\s+/g, " ")
    .replace(/[\s|—–-]+$/g, "")
    .replace(/^[|—–-\s]+/g, "")
    .trim();
  return stripped || "Free AI Fitness App";
}

const SeoData = ({
  seoTitle,
  seoDescription,
  url,
  metaImage,
  metaImageAlt,
  ogType = "website",
  publishDate,
  keywords,
  noindex = false,
  nofollow = false,
}: SeoDataProps) => {
  const fullTitle = withBrandTitle(seoTitle);
  const description = withBrandDescription(seoDescription);
  const canonical = canonicalUrl(url);
  const image =
    typeof metaImage === "string" && metaImage.startsWith("http")
      ? metaImage
      : typeof metaImage === "string" && metaImage
        ? canonicalUrl(metaImage)
        : OG_URL;

  const SEO = {
    title: toTemplateTitle(fullTitle),
    titleTemplate: "%s | AiMate Fitness",
    description,
    canonical,
    additionalMetaTags: [
      {
        name: "keywords",
        content: [...SITE_KEYWORDS, ...(keywords ?? [])].join(", "),
      },
    ],
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      type: ogType,
      locale: "en_US",
      site_name: "AiMate Fitness",
      publishedTime: publishDate,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: metaImageAlt || fullTitle,
        },
      ],
    },
    twitter: {
      cardType: "summary_large_image" as const,
      site: TWITTER_HANDLE,
      handle: TWITTER_HANDLE,
    },
  };

  return <NextSeo {...SEO} noindex={noindex} nofollow={nofollow} />;
};

export default SeoData;
