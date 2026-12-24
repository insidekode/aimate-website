import { homeType, menuType } from "@/lib/types";
import MainLayout from "../Layout/MainLayout";
import SeoData from "../Seo/SeoData";
import JsonLd from "../Seo/JsonLd";
import HaveAnyQuestions from "./HaveAnyQuestions";
import FaqSection from "./FaqSection";
import ReviewSection from "./ReviewSection";
import DownloadSection from "./DownloadSection";
import QuoteSection from "./QuoteSection";
import FeaturesSection from "./FeaturesSection";
import BannerSection from "./BannerSection";
import HowItWorksSection from "./HowItWorksSection";
import { urlFor } from "@/client/sanity-client";
import { homePageSchema, portableTextToPlain } from "@/lib/structuredData";

const HomeContent = ({
  navData,
  footerData,
  homeData,
}: {
  navData: menuType;
  footerData: menuType;
  homeData: homeType;
}) => {
  // FAQ structured data mirrors the visible FAQs below (de-duplicated in faqSchema).
  const faqItems = (homeData.faqs ?? [])
    .map((faq) => ({
      question: (faq.question ?? "").replace(/\s+/g, " ").trim(),
      answer: portableTextToPlain(faq.answer),
    }))
    .filter((faq) => faq.question && faq.answer);
  const screenshots = (homeData.appPreviews ?? [])
    .filter((p) => p?.previewImage)
    .slice(0, 3)
    .map((p) =>
      urlFor(p.previewImage as string)
        .width(540)
        .url()
    );

  return (
    <MainLayout navData={navData} footerData={footerData}>
      <SeoData
        seoTitle={
          homeData.seo?.title &&
          homeData.seo.title.trim().length > 3 &&
          !/^home$/i.test(homeData.seo.title.trim())
            ? homeData.seo.title
            : "AiMate Fitness — Free AI Fitness App | Personal AI Workout Assistant"
        }
        seoDescription={
          homeData.seo?.description &&
          homeData.seo.description.trim().length >= 30 &&
          !/^home$/i.test(homeData.seo.description.trim())
            ? homeData.seo.description
            : undefined
        }
        metaImage={
          typeof homeData.seo?.image === "string"
            ? homeData.seo.image
            : undefined
        }
        metaImageAlt="AiMate Fitness — free AI fitness app with personal AI workout assistant, personalized workout plans and AI diet recommendations"
        url="/"
      />
      <JsonLd data={homePageSchema(faqItems, screenshots)} />
      <div className="px-4">
        <BannerSection homeData={homeData} />
        <QuoteSection homeData={homeData} />
        <FeaturesSection homeData={homeData} />
        <HowItWorksSection />
        <DownloadSection homeData={homeData} />
      </div>
      <ReviewSection homeData={homeData} />
      <div className="px-4">
        <FaqSection homeData={homeData} />
        <HaveAnyQuestions homeData={homeData} />
      </div>
    </MainLayout>
  );
};

export default HomeContent;
