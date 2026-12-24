import { GetStaticProps } from "next";
import Link from "next/link";
import Image from "next/image";
import SanityClient, { urlFor } from "@/client/sanity-client";
import MainLayout from "@/components/Layout/MainLayout";
import SeoData from "@/components/Seo/SeoData";
import JsonLd from "@/components/Seo/JsonLd";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FooterQuery, NavQuery } from "@/graphql/LayoutQuery";
import { AppPreviewsQuery } from "@/graphql/PageQuery";
import { EARLY_ACCESS_URL, REVALIDATE_TIME } from "@/constant";
import { FITNESS_FEATURES, FREE_LINE, HUB_FAQS } from "@/lib/features";
import {
  breadcrumbSchema,
  faqSchema,
  softwareApplicationSchema,
} from "@/lib/structuredData";
import { menuType } from "@/lib/types";

type Props = {
  navData: menuType;
  footerData: menuType;
  heroScreenshot?: string;
};

const FeaturesHubPage = ({ navData, footerData, heroScreenshot }: Props) => {
  return (
    <MainLayout navData={navData} footerData={footerData}>
      <SeoData
        seoTitle="Features of AiMate Fitness — Free AI Fitness App"
        seoDescription="Explore every AiMate Fitness feature: AI fitness coach, personalized workout plans, AI diet recommendations, progress tracking and fitness dashboard. Free AI fitness app, free of cost."
        url="/features"
        keywords={[
          "AiMate Fitness features",
          "free AI fitness app features",
          "AI fitness app",
        ]}
      />
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Features", path: "/features" },
          ]),
          softwareApplicationSchema(heroScreenshot ? [heroScreenshot] : []),
          faqSchema(HUB_FAQS),
        ].filter(Boolean)}
      />

      <div className="max-w-gutter mx-auto px-4 py-10 md:py-14">
        <nav aria-label="Breadcrumb" className="text-sm opacity-70 mb-6">
          <ol className="flex items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-primary">
                AiMate Fitness
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-primary">
              Features
            </li>
          </ol>
        </nav>

        <div className="flex justify-center md:justify-start">
          <Badge>FEATURES</Badge>
        </div>
        <h1 className="text-3xl md:text-5xl font-nohemi text-center md:text-left mt-5 max-w-4xl">
          AiMate Fitness Features — The Free AI Fitness App Built Around You
        </h1>
        <p className="mt-5 max-w-3xl opacity-90 leading-relaxed text-base md:text-lg">
          AiMate Fitness is a free AI fitness app built around one person: you.
          Your personal AI workout assistant adapts to your goals, mood and
          pace, builds personalized workout plans and AI diet recommendations,
          tracks all your progress, and brings it together on one dashboard.
          Explore each feature below — every one explains its benefits, how
          AiMate Fitness works, and why it is free of cost.
        </p>

        {heroScreenshot && (
          <figure className="mt-10 w-[260px] mx-auto md:mx-0">
            <Image
              src={heroScreenshot}
              alt="AiMate Fitness app screenshot — free AI fitness app with AI fitness coach, personalized workouts and progress tracking"
              width={540}
              height={1160}
              priority
              className="w-full h-auto"
            />
            <figcaption className="text-sm opacity-60 mt-2 text-center">
              Screenshot from the AiMate Fitness app
            </figcaption>
          </figure>
        )}

        <ul className="mt-12 grid md:grid-cols-2 gap-6">
          {FITNESS_FEATURES.map((feature, i) => (
            <li key={feature.slug} className="fratures-card flex flex-col">
              <p
                aria-hidden="true"
                className="font-nohemi text-primary text-sm"
              >
                {String(i + 1).padStart(2, "0")}
              </p>
              <h2 className="font-nohemi text-2xl mt-2">
                <Link
                  href={`/features/${feature.slug}`}
                  className="hover:text-primary"
                >
                  {feature.heading}
                </Link>
              </h2>
              <p className="opacity-80 mt-3 leading-relaxed flex-1">
                {feature.intro[0]}
              </p>
              <Link
                href={`/features/${feature.slug}`}
                className="mt-4 inline-block text-primary underline underline-offset-4"
                aria-label={`Learn more about ${feature.name} in AiMate Fitness`}
              >
                Learn more about {feature.name} →
              </Link>
            </li>
          ))}
        </ul>

        <section aria-labelledby="how-hub-heading" className="mt-14">
          <h2 id="how-hub-heading" className="text-2xl md:text-4xl font-nohemi">
            How AiMate Fitness works
          </h2>
          <ol className="mt-6 space-y-4">
            {[
              [
                "Tell AiMate Fitness your goal",
                "Share your fitness goal, lifestyle, preferences, available time and equipment — your phone and a little space is enough to start.",
              ],
              [
                "Get your personalized AI plan",
                "Your AI fitness coach builds personalized workout plans and AI diet recommendations around you.",
              ],
              [
                "Train, eat and track daily",
                "Follow your plan with daily motivation from your personal AI workout assistant, and watch progress build on your dashboard.",
              ],
              [
                "Adapt and keep winning",
                "AiMate Fitness adapts as you progress, so your plan grows with you instead of going stale.",
              ],
            ].map(([title, text], i) => (
              <li key={i} className="fratures-card flex gap-4">
                <span
                  aria-hidden="true"
                  className="font-nohemi text-primary text-2xl shrink-0"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-nohemi text-lg">{title}</h3>
                  <p className="opacity-80 mt-1 leading-relaxed">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          aria-labelledby="free-hub-heading"
          className="mt-14 fratures-card"
        >
          <h2
            id="free-hub-heading"
            className="text-2xl md:text-3xl font-nohemi"
          >
            AiMate Fitness is free of cost
          </h2>
          <p className="mt-3 opacity-90 leading-relaxed max-w-3xl">
            {FREE_LINE}
          </p>
          <div className="flex flex-wrap gap-4 mt-6">
            <Link href="/#download">
              <Button>Download AiMate Fitness</Button>
            </Link>
            <a
              href={EARLY_ACCESS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline">
                Register for Early Access — Free
              </Button>
            </a>
          </div>
        </section>

        <section aria-labelledby="hub-faq-heading" className="mt-14">
          <h2 id="hub-faq-heading" className="text-2xl md:text-4xl font-nohemi">
            AiMate Fitness — Frequently Asked Questions
          </h2>
          <div className="mt-6 space-y-3">
            {HUB_FAQS.map((faq, i) => (
              <details key={i} className="fratures-card group">
                <summary className="cursor-pointer font-nohemi text-base md:text-lg list-none flex justify-between gap-4">
                  <span>{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className="text-primary group-open:rotate-45 transition-transform text-xl leading-none"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 opacity-80 leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default FeaturesHubPage;

export const getStaticProps: GetStaticProps<Props> = async () => {
  const [navData, footerData] = await Promise.all([
    SanityClient.fetch(NavQuery).catch(() => null),
    SanityClient.fetch(FooterQuery).catch(() => null),
  ]);
  let heroScreenshot: string | undefined;
  try {
    const home = await SanityClient.fetch(AppPreviewsQuery);
    const first = home?.appPreviews?.find((p: any) => p?.previewImage);
    if (first) heroScreenshot = urlFor(first.previewImage).width(540).url();
  } catch {
    heroScreenshot = undefined;
  }
  return {
    props: { navData, footerData, heroScreenshot },
    revalidate: REVALIDATE_TIME,
  };
};
