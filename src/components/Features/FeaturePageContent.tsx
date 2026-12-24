import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EARLY_ACCESS_URL } from "@/constant";
import {
  FREE_LINE,
  relatedFeatures,
  type FitnessFeature,
} from "@/lib/features";

export type Screenshot = { src: string; alt: string };

const FeaturePageContent = ({
  feature,
  screenshots,
}: {
  feature: FitnessFeature;
  screenshots: Screenshot[];
}) => {
  const related = relatedFeatures(feature);
  const [first, ...rest] = screenshots;

  return (
    <article className="max-w-gutter mx-auto px-4 py-10 md:py-14">
      <nav aria-label="Breadcrumb" className="text-sm opacity-70 mb-6">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-primary">
              AiMate Fitness
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/features" className="hover:text-primary">
              Features
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-primary">
            {feature.name}
          </li>
        </ol>
      </nav>

      <div className="flex justify-center md:justify-start">
        <Badge>{feature.name.toUpperCase()}</Badge>
      </div>
      <h1 className="text-3xl md:text-5xl font-nohemi text-center md:text-left mt-5 max-w-4xl leading-tight">
        {feature.heading}
      </h1>

      <div className="mt-6 space-y-4 max-w-3xl text-base md:text-lg opacity-90 leading-relaxed">
        {feature.intro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      {first && (
        <figure className="mt-10 flex flex-col md:flex-row gap-6 items-start">
          <div className="w-[260px] shrink-0 mx-auto md:mx-0">
            <Image
              src={first.src}
              alt={first.alt}
              width={540}
              height={1160}
              priority
              className="w-full h-auto"
            />
            <figcaption className="text-sm opacity-60 mt-2 text-center">
              {feature.name} inside the AiMate Fitness app
            </figcaption>
          </div>
          <div className="flex-1 grid sm:grid-cols-2 gap-5 w-full">
            {rest.slice(0, 2).map((s, i) => (
              <div key={i} className="w-[200px] mx-auto sm:mx-0">
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={540}
                  height={1160}
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </figure>
      )}

      <section aria-labelledby="benefits-heading" className="mt-14">
        <h2 id="benefits-heading" className="text-2xl md:text-4xl font-nohemi">
          Benefits of {feature.name} in AiMate Fitness
        </h2>
        <ul className="mt-6 grid md:grid-cols-2 gap-4">
          {feature.benefits.map((b, i) => (
            <li key={i} className="fratures-card flex gap-3">
              <span aria-hidden="true" className="text-primary font-bold">
                ✓
              </span>
              <span className="opacity-90 leading-relaxed">{b}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="how-heading" className="mt-14">
        <h2 id="how-heading" className="text-2xl md:text-4xl font-nohemi">
          How AiMate Fitness works: {feature.name}
        </h2>
        <ol className="mt-6 space-y-4">
          {feature.howItWorks.map((step, i) => (
            <li key={i} className="fratures-card flex gap-4">
              <span
                aria-hidden="true"
                className="font-nohemi text-primary text-2xl shrink-0"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="font-nohemi text-lg">{step.title}</h3>
                <p className="opacity-80 mt-1 leading-relaxed">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="free-heading" className="mt-14 fratures-card">
        <h2 id="free-heading" className="text-2xl md:text-3xl font-nohemi">
          {feature.name} — free of cost with AiMate Fitness
        </h2>
        <p className="mt-3 opacity-90 leading-relaxed max-w-3xl">{FREE_LINE}</p>
        <div className="flex flex-wrap gap-4 mt-6">
          <Link href="/#download">
            <Button>Download AiMate Fitness</Button>
          </Link>
          <a href={EARLY_ACCESS_URL} target="_blank" rel="noopener noreferrer">
            <Button variant="outline">Register for Early Access — Free</Button>
          </a>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="mt-14">
        <h2 id="faq-heading" className="text-2xl md:text-4xl font-nohemi">
          AiMate Fitness {feature.name} — FAQs
        </h2>
        <div className="mt-6 space-y-3">
          {feature.faqs.map((faq, i) => (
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

      <section aria-labelledby="related-heading" className="mt-14">
        <h2 id="related-heading" className="text-2xl md:text-3xl font-nohemi">
          More AiMate Fitness features
        </h2>
        <ul className="mt-6 grid md:grid-cols-3 gap-5">
          {related.map((r) => (
            <li key={r.slug} className="fratures-card">
              <h3 className="font-nohemi text-lg">
                <Link
                  href={`/features/${r.slug}`}
                  className="hover:text-primary"
                >
                  {r.name}
                </Link>
              </h3>
              <p className="opacity-70 mt-2 text-sm leading-relaxed line-clamp-3">
                {r.seoDescription}
              </p>
              <Link
                href={`/features/${r.slug}`}
                className="inline-block mt-3 text-sm text-primary underline underline-offset-4"
              >
                Learn more about {r.name} in AiMate Fitness →
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm opacity-70">
          <Link
            href="/features"
            className="text-primary underline underline-offset-4"
          >
            See all AiMate Fitness features
          </Link>
          {" · "}
          <Link
            href="/#features"
            className="text-primary underline underline-offset-4"
          >
            AiMate Fitness features on the homepage
          </Link>
        </p>
      </section>
    </article>
  );
};

export default FeaturePageContent;
