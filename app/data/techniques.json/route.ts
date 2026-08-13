import { techniques } from "@/data/techniques";
import { absoluteUrl, siteConfig, siteUpdatedAt } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const payload = {
    source: siteConfig.name,
    sourceUrl: absoluteUrl("/"),
    license: "CC BY 4.0",
    updatedAt: siteUpdatedAt,
    note: "ハンドル筐体での操作を前提とした内容です。家庭用シリーズとは操作の仕組みが異なります。",
    count: techniques.length,
    techniques: techniques.map((technique) => ({
      slug: technique.slug,
      name: technique.name,
      reading: technique.reading,
      level: technique.level,
      summary: technique.summary,
      points: technique.points,
      steps: technique.steps,
      url: absoluteUrl(`/techniques/${technique.slug}/`),
    })),
  };

  return Response.json(payload);
}
