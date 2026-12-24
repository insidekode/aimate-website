export type FeatureFaq = { question: string; answer: string };
export type FeatureStep = { title: string; text: string };

export type FitnessFeature = {
  slug: string;
  /** Short name, e.g. "AI Fitness Coach" */
  name: string;
  /** CMS/homepage card title(s) that should link to this page. */
  cardTitles: string[];
  /** <title> — always kept under ~70 characters where practical. */
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  /** H1 */
  heading: string;
  intro: string[];
  benefits: string[];
  howItWorks: FeatureStep[];
  faqs: FeatureFaq[];
};

const FREE_LINE =
  "AiMate Fitness is a free AI fitness app — free of cost. There is no charge to start your fitness journey with AiMate Fitness: join free, tell AiMate Fitness your goal, and follow your personalized plan from your phone.";

export const FITNESS_FEATURES: FitnessFeature[] = [
  {
    slug: "ai-fitness-coach",
    name: "AI Fitness Coach",
    cardTitles: [
      "ai fitness coach",
      "personal workout assistant",
      "your personal workout assistant",
    ],
    seoTitle:
      "AI Fitness Coach | Personal AI Workout Assistant — AiMate Fitness",
    seoDescription:
      "Meet your AI fitness coach in AiMate Fitness, the free AI fitness app. A personal AI workout assistant that adapts to your goals, mood and pace, and keeps you motivated. Free of cost.",
    keywords: [
      "AI fitness coach",
      "personal AI workout assistant",
      "AI workout assistant",
      "AiMate Fitness",
    ],
    heading: "AI Fitness Coach — Your Personal AI Workout Assistant",
    intro: [
      "AiMate Fitness is a personal AI workout assistant that stays with you every day. Unlike a generic workout video or a static fitness plan, your AiMate Fitness AI coach understands your mood, your goals and your pace like a real companion — and then adapts your training around them.",
      "Most people do not fail at fitness because they lack information. They fail because they are guessing what to do next, and guessing is exhausting. AiMate Fitness removes the guesswork: your AI fitness coach tells you what to do today, adjusts when life happens, and keeps motivating you until fitness becomes something you actually look forward to. All you need is your phone, a little space, and the choice to take that first step for yourself.",
    ],
    benefits: [
      "A personal AI workout assistant that adapts to your goals, mood and pace instead of forcing a one-size-fits-all plan.",
      "Daily motivation and gentle accountability, so staying consistent feels natural — without pressure.",
      "No gym equipment needed to get started; your AiMate Fitness coach works around the space and equipment you actually have.",
      "Guidance that grows with you: as your fitness improves, your AiMate Fitness coach evolves your workouts too.",
      "Completely free of cost — the AI fitness coach in AiMate Fitness is part of the free AI fitness app.",
    ],
    howItWorks: [
      {
        title: "Tell AiMate Fitness about you",
        text: "Share your fitness goal, your lifestyle, your schedule and how you like to train. This is the foundation your personal AI workout assistant builds on.",
      },
      {
        title: "Get coached every day",
        text: "Your AiMate Fitness AI coach plans your training around your goal, your mood and your pace, and checks in with you like a real companion.",
      },
      {
        title: "Adapt as you progress",
        text: "Finished a workout easily? Struggling today? AiMate Fitness adapts the next step instead of leaving you stuck with a plan that no longer fits.",
      },
      {
        title: "Stay consistent without pressure",
        text: "Small daily steps, motivated by your AiMate Fitness coach, turn into real, lasting progress — tracked on your AiMate Fitness dashboard.",
      },
    ],
    faqs: [
      {
        question: "What is an AI fitness coach?",
        answer:
          "An AI fitness coach is a personal assistant inside a fitness app that uses your goals, preferences and progress to plan, adapt and motivate your workouts. In AiMate Fitness, your AI coach understands your mood, goals and pace and helps you stay consistent without pressure.",
      },
      {
        question: "Is the AiMate Fitness AI coach free?",
        answer:
          "Yes. AiMate Fitness is a free AI fitness app and free of cost, including your personal AI workout assistant. You can join the AiMate Fitness early-access list free from this website.",
      },
      {
        question: "Do I need gym equipment to use the AiMate Fitness AI coach?",
        answer:
          "No. You can start with AiMate Fitness using only your phone and a little space. Your AI fitness coach builds your plan around what you have available.",
      },
      {
        question: "How is AiMate Fitness different from a normal workout app?",
        answer:
          "A normal workout app shows you videos. AiMate Fitness is a personal AI workout assistant: it adapts to your goals, mood and pace, motivates you daily, and grows with you instead of giving everyone the same plan.",
      },
    ],
  },
  {
    slug: "personalized-workout-plans",
    name: "Personalized Workout Plans",
    cardTitles: [
      "personalized workout plans",
      "personalised workout plans",
      "ai workout plans",
    ],
    seoTitle: "Personalized Workout Plans by AI | Free — AiMate Fitness",
    seoDescription:
      "Get personalized workout plans built by AI around your goals, lifestyle and pace with AiMate Fitness, the free AI fitness app. No guesswork, no gym equipment needed to start. Free of cost.",
    keywords: [
      "personalized workout plans",
      "AI workout plan",
      "workout plans",
      "free workout planner app",
      "AiMate Fitness",
    ],
    heading: "Personalized Workout Plans, Built Around You by AI",
    intro: [
      "A workout plan only works if it fits your life. AiMate Fitness builds personalized workout plans around your fitness goal, your lifestyle, the time you actually have and the pace you can sustain — then adapts them as you progress, so you are never stuck training to yesterday's ability.",
      "Instead of scrolling through random workouts and hoping they fit together, open AiMate Fitness and know exactly what to do today. Your personal AI workout assistant sequences your training, keeps it varied and motivating, and adjusts the difficulty as you get stronger. That is how a free AI fitness app turns guessing into winning.",
    ],
    benefits: [
      "Workouts planned around your goal — strength, general fitness, consistency or another target you choose in AiMate Fitness.",
      "Plans that adapt to your available time, space and equipment; start with no gym equipment at all.",
      "Variety built in by your AI coach, so progress stays motivating instead of repetitive.",
      "Difficulty that grows with you as your fitness and confidence improve.",
      "Free of cost: personalized workout plans are part of the free AiMate Fitness app.",
    ],
    howItWorks: [
      {
        title: "Set your goal in AiMate Fitness",
        text: "Tell AiMate Fitness what you want to achieve, how often you can train, and what you have available — your phone and a little space is enough to begin.",
      },
      {
        title: "AI builds your workout plan",
        text: "Your personal AI workout assistant creates a personalized plan matched to your goal, lifestyle and current pace.",
      },
      {
        title: "Train with daily guidance",
        text: "Open AiMate Fitness each day and follow today's workout. Your AI coach keeps you motivated and on track.",
      },
      {
        title: "Your plan evolves with you",
        text: "As you complete workouts and your fitness improves, AiMate Fitness adapts your plan so progress never stalls.",
      },
    ],
    faqs: [
      {
        question: "Are personalized workout plans in AiMate Fitness free?",
        answer:
          "Yes. AiMate Fitness is a free AI fitness app, free of cost, including personalized workout plans generated around your goals and lifestyle.",
      },
      {
        question:
          "Can I use AiMate Fitness workout plans without gym equipment?",
        answer:
          "Yes. You do not need gym equipment to start with AiMate Fitness. Your personalized plan is built around the space and equipment you have, starting with just your phone and a little room.",
      },
      {
        question: "How does AI personalize my workout plan?",
        answer:
          "AiMate Fitness takes your goal, lifestyle, available time and pace, then builds and continually adapts your plan as you progress — instead of giving every user the identical routine.",
      },
    ],
  },
  {
    slug: "ai-diet-recommendations",
    name: "Personalized AI Diet Recommendations",
    cardTitles: [
      "personalized ai diet recommendations",
      "ai diet recommendations",
      "diet recommendations",
    ],
    seoTitle:
      "Personalized AI Diet Recommendations & Meal Plans — AiMate Fitness",
    seoDescription:
      "Get customized meal suggestions based on your fitness goals, preferences and lifestyle with AiMate Fitness. Personalized AI diet recommendations in a free AI fitness app — free of cost.",
    keywords: [
      "AI diet recommendations",
      "personalized diet plan",
      "AI meal planner",
      "AI nutrition",
      "AiMate Fitness",
    ],
    heading: "Personalized AI Diet Recommendations for Your Goals",
    intro: [
      "Training is only half of fitness — what you eat decides how far your training takes you. AiMate Fitness gives you personalized AI diet recommendations: customized meal suggestions based on your fitness goals, your preferences and your lifestyle, so eating well stops feeling like a second full-time job.",
      "Generic diet charts fail because they ignore how you actually live and eat. AiMate Fitness combines your workout plan with AI diet guidance, so your meals support your training and your goal instead of fighting them. One free AI fitness app for both sides of your transformation.",
    ],
    benefits: [
      "Customized meal suggestions based on your fitness goals, food preferences and lifestyle — not a generic diet chart.",
      "Diet guidance that works alongside your AiMate Fitness workout plans, so training and eating pull in the same direction.",
      "Recommendations you can actually follow in everyday life, built around businesses, budgets and habits you already have.",
      "Support for staying consistent: when your eating supports your training, motivation compounds.",
      "Free of cost: personalized AI diet recommendations are part of the free AiMate Fitness app.",
    ],
    howItWorks: [
      {
        title: "Share your goal and preferences",
        text: "Tell AiMate Fitness your fitness goal, the foods you like and dislike, and how your lifestyle actually works.",
      },
      {
        title: "Receive AI diet recommendations",
        text: "AiMate Fitness generates customized meal suggestions matched to your goal, preferences and lifestyle.",
      },
      {
        title: "Follow guidance that fits your training",
        text: "Your diet recommendations sit alongside your personalized workout plans, so each day's meals support each day's training.",
      },
      {
        title: "Adjust and stay consistent",
        text: "As your goals and progress change, AiMate Fitness adapts your recommendations — progress you can see on your dashboard.",
      },
    ],
    faqs: [
      {
        question: "What are AI diet recommendations in AiMate Fitness?",
        answer:
          "They are personalized meal suggestions generated by AI from your fitness goals, food preferences and lifestyle, so your diet supports your training instead of being a one-size-fits-all chart.",
      },
      {
        question: "Is AI diet guidance in AiMate Fitness free?",
        answer:
          "Yes. AiMate Fitness is a free AI fitness app and free of cost, including personalized AI diet recommendations.",
      },
      {
        question: "Does AiMate Fitness replace a doctor or dietitian?",
        answer:
          "No. AiMate Fitness provides general fitness and diet guidance to support healthy habits. For medical conditions or individualized clinical advice, consult a qualified healthcare professional.",
      },
    ],
  },
  {
    slug: "progress-tracking",
    name: "Track Your Progress",
    cardTitles: ["track your progress", "progress tracking"],
    seoTitle:
      "Track Your Fitness Progress | Free Progress Tracker — AiMate Fitness",
    seoDescription:
      "Track all your progress in one place with AiMate Fitness, the free AI fitness app. See your consistency, workouts and milestones add up — motivation you can measure. Free of cost.",
    keywords: [
      "fitness progress tracking",
      "workout progress tracker",
      "track your progress",
      "fitness tracker app",
      "AiMate Fitness",
    ],
    heading: "Track Your Progress and See How Far You Have Come",
    intro: [
      "Progress you cannot see is motivation you cannot use. AiMate Fitness lets you easily track all your progress in one place, so the workouts you completed, the days you showed up and the distance you have travelled are always in front of you.",
      "Consistency is what transforms fitness, and tracking is what protects consistency. When a busy week tries to convince you that nothing is changing, your AiMate Fitness progress record proves otherwise — and your personal AI workout assistant uses that record to adapt your next steps.",
    ],
    benefits: [
      "All your fitness progress in one clear record inside AiMate Fitness — no spreadsheets, no guesswork.",
      "Visible proof of consistency on the days motivation dips, turning 'I feel stuck' into 'look how far I've come'.",
      "Progress data that helps your AiMate Fitness AI coach adapt your workouts to your real pace.",
      "Milestones that make the journey rewarding, not just the destination.",
      "Free of cost: progress tracking is part of the free AiMate Fitness app.",
    ],
    howItWorks: [
      {
        title: "Train with AiMate Fitness",
        text: "Follow your personalized workout plan and let your AI fitness coach guide each day.",
      },
      {
        title: "Your progress is recorded",
        text: "As you complete workouts and stay consistent, AiMate Fitness tracks your progress for you.",
      },
      {
        title: "Review your journey",
        text: "Open your AiMate Fitness dashboard to see your progress add up over days and weeks.",
      },
      {
        title: "Use progress to keep going",
        text: "Visible progress fuels motivation — and helps your AI coach set the right next challenge.",
      },
    ],
    faqs: [
      {
        question: "How does progress tracking work in AiMate Fitness?",
        answer:
          "AiMate Fitness records your completed workouts and consistency in one place, visible on your fitness dashboard, so you can review your progress and your AI coach can adapt your plan to your pace.",
      },
      {
        question: "Is fitness progress tracking in AiMate Fitness free?",
        answer:
          "Yes. Tracking all your progress is part of AiMate Fitness, a free AI fitness app — free of cost.",
      },
      {
        question: "Why is tracking progress important for fitness?",
        answer:
          "Visible progress proves your effort is compounding, protects motivation on hard days, and shows your AI coach exactly how to adapt your workouts next.",
      },
    ],
  },
  {
    slug: "fitness-dashboard",
    name: "Fitness Dashboard",
    cardTitles: ["dashboard", "fitness dashboard"],
    seoTitle:
      "Fitness Dashboard | Your AiMate Fitness Overview — AiMate Fitness",
    seoDescription:
      "See how the AiMate Fitness dashboard looks: your AI workouts, diet guidance and progress in one clear view. Part of the free AI fitness app AiMate Fitness — free of cost.",
    keywords: [
      "fitness dashboard",
      "workout dashboard app",
      "fitness app dashboard",
      "AiMate Fitness",
    ],
    heading: "Your AiMate Fitness Dashboard — Everything in One View",
    intro: [
      "Your AiMate Fitness dashboard is the home of your fitness journey. It brings your daily AI coaching, your personalized workout plan, your diet recommendations and your tracked progress together in one clear view — so opening AiMate Fitness always answers one question instantly: what do I do today?",
      "A dashboard sounds simple, but it is the habit engine of AiMate Fitness. One glance shows today's workout from your AI fitness coach, how your meals support your goal, and how far your consistency has already taken you. Everything you need, nothing you have to hunt for.",
    ],
    benefits: [
      "Today's AI-coached workout front and center — no digging through menus or random videos.",
      "Your progress and consistency visible at a glance, keeping motivation high.",
      "Diet recommendations alongside training, so your whole day's plan is in one place.",
      "A calm, focused home screen designed around your next action, not clutter.",
      "Free of cost: the AiMate Fitness dashboard is part of the free AI fitness app.",
    ],
    howItWorks: [
      {
        title: "Open AiMate Fitness",
        text: "Your dashboard greets you with today's focus from your personal AI workout assistant.",
      },
      {
        title: "Follow today's plan",
        text: "Complete the workout your AI coach has planned around your goal, mood and pace.",
      },
      {
        title: "Check your progress",
        text: "See your tracked progress and consistency build up over time, right on your dashboard.",
      },
      {
        title: "Plan tomorrow in seconds",
        text: "Your AiMate Fitness coach adapts tomorrow's plan from today's progress — momentum on autopilot.",
      },
    ],
    faqs: [
      {
        question: "What does the AiMate Fitness dashboard show?",
        answer:
          "Your dashboard brings together your daily AI-coached workout, personalized diet recommendations and tracked progress in one clear view, so you always know today's next step.",
      },
      {
        question: "Is the AiMate Fitness dashboard free?",
        answer:
          "Yes. AiMate Fitness is a free AI fitness app — free of cost — including the fitness dashboard.",
      },
      {
        question: "Do I need gym equipment to use the dashboard?",
        answer:
          "No. Start with your phone and a little space. Your AiMate Fitness plan is built around what you have available.",
      },
    ],
  },
];

export const HUB_FAQS: FeatureFaq[] = [
  {
    question: "What is AiMate Fitness?",
    answer:
      "AiMate Fitness is a free AI fitness app and personal AI workout assistant. It adapts to your goals, mood and pace, builds personalized workout plans and AI diet recommendations, and tracks your progress on one dashboard.",
  },
  {
    question: "Is AiMate Fitness free?",
    answer:
      "Yes. AiMate Fitness is free of cost. You can join the early-access list free from this website and start your fitness journey with your phone and a little space.",
  },
  {
    question: "Do I need gym equipment to use AiMate Fitness?",
    answer:
      "No. You can start with AiMate Fitness with no gym equipment — just your phone and a little space. Your plan is built around what you have available.",
  },
  {
    question: "How does AiMate Fitness work?",
    answer:
      "Tell AiMate Fitness your goal, lifestyle and preferences. Your AI fitness coach builds personalized workouts and diet guidance, motivates you daily, adapts as you progress, and tracks everything on your dashboard.",
  },
];

export function getFeatureBySlug(slug: string): FitnessFeature | undefined {
  return FITNESS_FEATURES.find((f) => f.slug === slug);
}

export function getFeatureForCardTitle(
  title: string | undefined | null
): FitnessFeature | undefined {
  const t = (title ?? "").trim().toLowerCase();
  if (!t) return undefined;
  return FITNESS_FEATURES.find((f) => f.cardTitles.includes(t));
}

export function relatedFeatures(feature: FitnessFeature): FitnessFeature[] {
  return FITNESS_FEATURES.filter((f) => f.slug !== feature.slug).slice(0, 3);
}

export { FREE_LINE };
