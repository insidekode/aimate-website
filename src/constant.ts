export const SITE_URL = "https://www.aimate.club";
export const REVALIDATE_TIME = 100;

/** Always use this full brand phrase in titles, app listings, profiles and articles. */
export const BRAND_NAME = "AiMate Fitness";
export const BRAND_ALTERNATE_NAME = "AiMate";
export const SITE_TAGLINE =
  "Free AI fitness app with a personal AI workout assistant, personalized workout plans, AI diet recommendations and progress tracking.";
export const SITE_DESCRIPTION =
  "AiMate Fitness is a free AI fitness app. Get a personal AI workout assistant, personalized workout plans, AI diet recommendations, a fitness dashboard and progress tracking — free of cost. Find out how AiMate Fitness works.";
export const SITE_KEYWORDS = [
  "AiMate Fitness",
  "AI fitness app",
  "free AI fitness app",
  "AI fitness coach",
  "personal AI workout assistant",
  "personalized workout plans",
  "AI diet recommendations",
  "fitness app",
  "workout tracker app",
  "fitness dashboard",
  "best fitness apps",
];
export const OG_IMAGE_PATH = "/og-image.png";
export const OG_URL = `${SITE_URL}${OG_IMAGE_PATH}`;
export const TWITTER_HANDLE = "@aimateclub";
export const INSTAGRAM_URL = "https://www.instagram.com/aimate.club/";
export const CONTACT_EMAIL = "admin@aimate.club";
export const EARLY_ACCESS_URL = "https://forms.gle/RsQdQedp9Sseh1no7";

/** Titles from the CMS that carry no search value ("Home", "test", …). */
export const GENERIC_SEO_TITLES = new Set([
  "home",
  "test",
  "aimate",
  "ai.mate",
  "untitled",
]);

/**
 * Return a title that always contains the full brand phrase "AiMate Fitness"
 * and falls back to a keyword-rich default when the CMS title is missing/generic.
 */
export function withBrandTitle(
  title: string | undefined | null,
  fallback = `AiMate Fitness — ${SITE_TAGLINE}`
): string {
  const trimmed = (title ?? "").trim();
  if (!trimmed || GENERIC_SEO_TITLES.has(trimmed.toLowerCase()))
    return fallback;
  if (/\baimate fitness\b/i.test(trimmed)) return trimmed;
  const withoutTrailingBrand = trimmed
    .replace(/[\s|—–-]+ai\.?mate\s*$/i, "")
    .trim();
  return `${withoutTrailingBrand} | AiMate Fitness`;
}

export function withBrandDescription(
  description: string | undefined | null,
  fallback = SITE_DESCRIPTION
): string {
  const trimmed = (description ?? "").trim();
  if (!trimmed || trimmed.length < 30 || /^home$/i.test(trimmed))
    return fallback;
  return /aimate fitness/i.test(trimmed)
    ? trimmed
    : `${trimmed} Discover AiMate Fitness — the free AI fitness app.`;
}

/** Normalise a path to a canonical absolute URL on SITE_URL (no trailing slash, matching Next.js). */
export function canonicalUrl(path: string | undefined | null): string {
  const raw = (path ?? "/").trim();
  let normalised = raw.startsWith("http") ? raw : `/${raw.replace(/^\/+/, "")}`;
  if (!normalised.startsWith("http")) {
    normalised = normalised.replace(/\/+$/, "");
    if (normalised === "" || normalised === "/") return SITE_URL;
    return `${SITE_URL}${normalised}`;
  }
  return normalised.replace(/\/+$/, "");
}
