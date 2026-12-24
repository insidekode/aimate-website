import { GetStaticPaths, GetStaticProps } from "next";
import SanityClient, { urlFor } from "@/client/sanity-client";
import MainLayout from "@/components/Layout/MainLayout";
import SeoData from "@/components/Seo/SeoData";
import JsonLd from "@/components/Seo/JsonLd";
import FeaturePageContent, {
  type Screenshot,
} from "@/components/Features/FeaturePageContent";
import { FooterQuery, NavQuery } from "@/graphql/LayoutQuery";
import { AppPreviewsQuery } from "@/graphql/PageQuery";
import { REVALIDATE_TIME } from "@/constant";
import {
  FITNESS_FEATURES,
  getFeatureBySlug,
  type FitnessFeature,
} from "@/lib/features";
import { featurePageSchema } from "@/lib/structuredData";
import { menuType } from "@/lib/types";

type Props = {
  navData: menuType;
  footerData: menuType;
  feature: FitnessFeature;
  screenshots: Screenshot[];
};

const FeaturePage = ({ navData, footerData, feature, screenshots }: Props) => {
  const url = `/features/${feature.slug}`;
  return (
    <MainLayout navData={navData} footerData={footerData}>
      <SeoData
        seoTitle={feature.seoTitle}
        seoDescription={feature.seoDescription}
        url={url}
        keywords={feature.keywords}
        metaImageAlt={`${feature.name} in AiMate Fitness — free AI fitness app`}
        ogType="website"
      />
      <JsonLd
        data={featurePageSchema(
          feature,
          screenshots.map((s) => s.src)
        )}
      />
      <FeaturePageContent feature={feature} screenshots={screenshots} />
    </MainLayout>
  );
};

export default FeaturePage;

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: FITNESS_FEATURES.map((f) => ({ params: { feature: f.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const feature = getFeatureBySlug(String(params?.feature ?? ""));
  if (!feature) return { notFound: true };

  const [navData, footerData] = await Promise.all([
    SanityClient.fetch(NavQuery).catch(() => null),
    SanityClient.fetch(FooterQuery).catch(() => null),
  ]);

  // Real app screenshots from the CMS. Feature copy renders even if the CMS
  // is unreachable, so SEO pages never depend on a single fetch.
  let screenshots: Screenshot[] = [];
  try {
    const home = await SanityClient.fetch(AppPreviewsQuery);
    const previews: { previewImage: unknown; previewAltText?: string }[] =
      home?.appPreviews ?? [];
    screenshots = previews
      .filter((p) => p?.previewImage)
      .slice(0, 3)
      .map((p, i) => ({
        src: urlFor(p.previewImage as string)
          .width(540)
          .url(),
        alt:
          p.previewAltText &&
          p.previewAltText.trim().length > 30 &&
          !/^preview\s*\d*$/i.test(p.previewAltText.trim())
            ? p.previewAltText
            : `AiMate Fitness app screenshot ${i + 1} — ${feature.name} in the free AI fitness app AiMate Fitness`,
      }));
  } catch {
    screenshots = [];
  }

  return {
    props: { navData, footerData, feature, screenshots },
    revalidate: REVALIDATE_TIME,
  };
};
