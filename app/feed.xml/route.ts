import { courseGuides } from "@/data/courses";
import { games } from "@/data/games";
import { techniques } from "@/data/techniques";
import { prefectureBySlug, prefectures } from "@/data/prefectures";
import { reports } from "@/lib/reports";
import { absoluteUrl, siteConfig, siteUpdatedAt } from "@/lib/site";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const pubDate = new Date(siteUpdatedAt).toUTCString();

  const items = [
    ...reports.slice(0, 30).map((report) => {
      const prefecture = prefectureBySlug.get(report.prefecture);
      return {
        title: `【稼働報告】${prefecture?.name ?? ""} ${report.storeName}`,
        url: absoluteUrl(`/locations/${report.prefecture}/`),
        description: `${report.status === "installed" ? "稼働中の報告" : report.status === "removed" ? "撤去済みの報告" : "状況不明の報告"}（${report.postedAt}時点）${report.comment ? `：${report.comment}` : ""}`,
        pubDate: new Date(report.postedAt).toUTCString(),
      };
    }),
    ...games.map((game) => ({
      title: game.name,
      url: absoluteUrl(`/games/${game.slug}/`),
      description: game.summary,
      pubDate,
    })),
    ...courseGuides.map((course) => ({
      title: `${course.name}の攻略`,
      url: absoluteUrl(`/courses/${course.slug}/`),
      description: course.summary,
      pubDate,
    })),
    ...techniques.map((technique) => ({
      title: `${technique.name}のやり方`,
      url: absoluteUrl(`/techniques/${technique.slug}/`),
      description: technique.summary,
      pubDate,
    })),
    ...prefectures.slice(0, 20).map((prefecture) => ({
      title: `${prefecture.name}の設置状況`,
      url: absoluteUrl(`/locations/${prefecture.slug}/`),
      description: prefecture.note,
      pubDate,
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteConfig.name)}</title>
    <link>${absoluteUrl("/")}</link>
    <description>${escapeXml(siteConfig.description)}</description>
    <language>ja</language>
    <lastBuildDate>${pubDate}</lastBuildDate>
    <atom:link href="${absoluteUrl("/feed.xml")}" rel="self" type="application/rss+xml" />
${items
  .map(
    (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${item.url}</link>
      <guid isPermaLink="false">${escapeXml(`${item.url}#${item.title}`)}</guid>
      <description>${escapeXml(item.description)}</description>
      <pubDate>${item.pubDate}</pubDate>
    </item>`,
  )
  .join("\n")}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
