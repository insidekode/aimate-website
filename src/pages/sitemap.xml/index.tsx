import SanityClient from "@/client/sanity-client";
import { SITE_URL } from "@/constant";
import { FITNESS_FEATURES } from "@/lib/features";
import { SitemapQuery } from "@/graphql/PageQuery";

type SitemapEntry = {
  loc: string;
  lastmod?: string;
  priority: string;
  changefreq: string;
};

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function generateSiteMap(entries: SitemapEntry[]) {
  const urls = entries
    .map(
      (e) => `  <url>
    <loc>${escapeXml(e.loc)}</loc>
    <lastmod>${e.lastmod ?? new Date().toISOString()}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

export async function getServerSideProps({ res }: any) {
  const now = new Date().toISOString();
  const entries: SitemapEntry[] = [
    { loc: SITE_URL, lastmod: now, priority: "1.0", changefreq: "weekly" },
    {
      loc: `${SITE_URL}/features`,
      lastmod: now,
      priority: "0.9",
      changefreq: "monthly",
    },
    ...FITNESS_FEATURES.map((f) => ({
      loc: `${SITE_URL}/features/${f.slug}`,
      lastmod: now,
      priority: "0.8",
      changefreq: "monthly" as const,
    })),
    {
      loc: `${SITE_URL}/contact`,
      lastmod: now,
      priority: "0.5",
      changefreq: "yearly",
    },
  ];

  // CMS pages (privacy policy, terms, …). The sitemap must still be valid
  // if Sanity is unreachable, so failures fall back to the static entries.
  try {
    const data = await SanityClient.fetch(SitemapQuery);
    const seen = new Set(entries.map((e) => e.loc));
    for (const item of data ?? []) {
      const slug = item?.slug?.current;
      if (!slug) continue;
      const loc = `${SITE_URL}/${slug}`;
      if (seen.has(loc)) continue;
      seen.add(loc);
      entries.push({
        loc,
        lastmod: item._updatedAt ?? now,
        priority: "0.5",
        changefreq: "yearly",
      });
    }
  } catch {
    // static entries above are always included
  }

  const sitemap = generateSiteMap(entries);
  res.setHeader("Content-Type", "text/xml");
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=3600, stale-while-revalidate=86400"
  );
  res.write(sitemap);
  res.end();

  return { props: {} };
}

export default function SiteMap() {
  return null;
}
