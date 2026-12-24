import { SITE_URL } from "@/constant";

/**
 * AI-search and search crawlers that are explicitly allowed to crawl and cite
 * AiMate Fitness. Keep public/robots.txt in sync with this list.
 */
export const AI_SEARCH_USER_AGENTS = [
  "OAI-SearchBot",
  "GPTBot",
  "ChatGPT-User",
  "ClaudeBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Meta-ExternalAgent",
  "CCBot",
] as const;

export const SEARCH_USER_AGENTS = ["Googlebot", "Bingbot", "Applebot"] as const;

export function buildRobotsTxt(): string {
  // Each group needs its own Disallow: a group with a specific User-agent
  // overrides the "*" group rather than inheriting from it. Static assets
  // stay crawlable so Google and AI search can render every page.
  const allowBlock = (agent: string) =>
    `User-agent: ${agent}\nAllow: /\nDisallow: /api/`;
  const blocks = [
    `# AiMate Fitness — search and AI-search crawlers are welcome.\n# Full brand: AiMate Fitness (${SITE_URL})`,
    allowBlock("*"),
    ...SEARCH_USER_AGENTS.map(allowBlock),
    ...AI_SEARCH_USER_AGENTS.map(allowBlock),
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    `Host: ${SITE_URL}`,
  ];
  return blocks.join("\n\n") + "\n";
}
