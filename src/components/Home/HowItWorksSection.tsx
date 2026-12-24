import Link from "next/link";
import { FITNESS_FEATURES, FREE_LINE } from "@/lib/features";
import { Badge } from "../ui/badge";

const STEPS = [
  {
    title: "Tell AiMate Fitness your goal",
    text: "Share your fitness goal, lifestyle, preferences, available time and equipment. To start with AiMate Fitness you only need your phone and a little space — no gym equipment required.",
  },
  {
    title: "Your AI coach builds your plan",
    text: "Your personal AI workout assistant creates personalized workout plans and, if you want them, personalized AI diet recommendations matched to your goals and lifestyle.",
  },
  {
    title: "Train and eat with daily guidance",
    text: "AiMate Fitness adapts to your mood and pace, motivates you every day like a real companion, and turns fitness into something you look forward to — without pressure.",
  },
  {
    title: "Track progress and keep winning",
    text: "All your progress is tracked on your AiMate Fitness dashboard, and your AI fitness coach uses it to adapt your next steps as you grow stronger.",
  },
];

/**
 * Plain, server-rendered copy so search engines and AI search can crawl how
 * AiMate Fitness works without waiting on animation. The animated sections
 * above and below keep the same messages visually.
 */
const HowItWorksSection = () => {
  return (
    <section
      aria-labelledby="how-aimate-works-heading"
      className="max-w-gutter mx-auto py-8 md:py-14"
    >
      <div className="flex justify-center">
        <Badge>HOW IT WORKS</Badge>
      </div>
      <h2
        id="how-aimate-works-heading"
        className="text-2xl md:text-4xl capitalize font-nohemi text-center mt-5"
      >
        How AiMate Fitness works — the free AI fitness app
      </h2>
      <p className="opacity-80 my-4 text-center max-w-2xl mx-auto leading-relaxed">
        AiMate Fitness is your personal workout assistant: an AI fitness coach
        that adapts, motivates and grows with you, transforming your fitness
        journey from guessing to winning.
      </p>

      <ol className="grid md:grid-cols-2 gap-5 mt-8 text-left">
        {STEPS.map((step, i) => (
          <li key={step.title} className="fratures-card flex gap-4">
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

      <h3 className="font-nohemi text-xl md:text-2xl mt-10 text-center">
        Explore every AiMate Fitness feature
      </h3>
      <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-4 text-center">
        {FITNESS_FEATURES.map((feature) => (
          <li key={feature.slug}>
            <Link
              href={`/features/${feature.slug}`}
              className="text-primary underline underline-offset-4 hover:opacity-80"
            >
              {feature.name} in AiMate Fitness
            </Link>
          </li>
        ))}
        <li>
          <Link
            href="/features"
            className="text-primary underline underline-offset-4 hover:opacity-80"
          >
            All AiMate Fitness features
          </Link>
        </li>
      </ul>

      <p className="opacity-80 mt-8 text-center max-w-2xl mx-auto leading-relaxed">
        {FREE_LINE}
      </p>
    </section>
  );
};

export default HowItWorksSection;
