import { DefaultSeo } from "next-seo";
import {
  BRAND_NAME,
  OG_URL,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_URL,
  TWITTER_HANDLE,
} from "@/constant";

const BaseSeo = () => {
  return (
    <DefaultSeo
      titleTemplate="%s | AiMate Fitness"
      defaultTitle="AiMate Fitness — Free AI Fitness App | Personal AI Workout Assistant & AI Diet Plans"
      description={SITE_DESCRIPTION}
      canonical={SITE_URL}
      additionalMetaTags={[
        { name: "keywords", content: SITE_KEYWORDS.join(", ") },
        { name: "author", content: BRAND_NAME },
        {
          name: "robots",
          content:
            "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
        },
        { name: "theme-color", content: "#1c1c1e" },
        { name: "application-name", content: BRAND_NAME },
      ]}
      additionalLinkTags={[
        { rel: "manifest", href: "/manifest.webmanifest" },
        { rel: "icon", href: "/favicon.ico" },
        { rel: "apple-touch-icon", href: "/icons/apple-touch-icon.png" },
      ]}
      twitter={{
        cardType: "summary_large_image",
        site: TWITTER_HANDLE,
        handle: TWITTER_HANDLE,
      }}
      openGraph={{
        title:
          "AiMate Fitness — Free AI Fitness App | Personal AI Workout Assistant",
        description: SITE_DESCRIPTION,
        type: "website",
        locale: "en_US",
        url: SITE_URL,
        site_name: BRAND_NAME,
        images: [
          {
            url: OG_URL,
            width: 1200,
            height: 630,
            alt: "AiMate Fitness — free AI fitness app with personal AI workout assistant, personalized workout plans and AI diet recommendations",
          },
        ],
      }}
    />
  );
};

export default BaseSeo;
