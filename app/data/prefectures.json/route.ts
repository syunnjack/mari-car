import { prefectures, regions } from "@/data/prefectures";
import { prefectureSummary } from "@/lib/reports";
import { absoluteUrl, siteConfig, siteUpdatedAt } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const payload = {
    source: siteConfig.name,
    sourceUrl: absoluteUrl("/"),
    license: "CC BY 4.0",
    updatedAt: siteUpdatedAt,
    note: "installed / removed の件数は本サイトへの利用者報告の集計です。報告0件は「設置なし」を意味しません。",
    regions: regions.map((region) => ({
      slug: region.slug,
      name: region.name,
      url: absoluteUrl(`/locations/regions/${region.slug}/`),
    })),
    count: prefectures.length,
    prefectures: prefectures.map((prefecture) => {
      const summary = prefectureSummary(prefecture.slug);
      return {
        code: prefecture.code,
        slug: prefecture.slug,
        name: prefecture.name,
        reading: prefecture.reading,
        region: prefecture.region,
        capital: prefecture.capital,
        reports: {
          total: summary.total,
          installedStores: summary.installed,
          removedStores: summary.removed,
          latestPostedAt: summary.latestPostedAt ?? null,
        },
        url: absoluteUrl(`/locations/${prefecture.slug}/`),
      };
    }),
  };

  return Response.json(payload);
}
