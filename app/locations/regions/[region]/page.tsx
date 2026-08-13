import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { ReportList } from "@/components/ReportList";
import { regions, regionBySlug, prefecturesInRegion } from "@/data/prefectures";
import { itemListJsonLd } from "@/lib/jsonld";
import { latestReportsIn, prefectureSummary } from "@/lib/reports";
import { absoluteUrl, openGraphFor } from "@/lib/site";

type Params = { region: string };

export function generateStaticParams(): Params[] {
  return regions.map((region) => ({ region: region.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { region: slug } = await params;
  const region = regionBySlug.get(slug);
  if (!region) return {};

  const list = prefecturesInRegion(slug);
  const installed = list.reduce((sum, p) => sum + prefectureSummary(p.slug).installed, 0);
  const title = `${region.name}のアーケード版マリオカート設置状況｜${list.length}都道府県`;
  const description = `${region.name}（${list
    .map((p) => p.name)
    .join("・")}）のゲームセンターにおける、アーケード版マリオカートの設置・稼働状況まとめ。現在の稼働報告は${installed}店。`;

  return {
    title,
    description,
    alternates: { canonical: `/locations/regions/${slug}/` },
    openGraph: openGraphFor({
      title,
      description,
      path: absoluteUrl(`/locations/regions/${slug}/`),
    }),
  };
}

export default async function RegionPage({ params }: { params: Promise<Params> }) {
  const { region: slug } = await params;
  const region = regionBySlug.get(slug);
  if (!region) notFound();

  const list = prefecturesInRegion(slug);
  const installed = list.reduce((sum, p) => sum + prefectureSummary(p.slug).installed, 0);
  const total = list.reduce((sum, p) => sum + prefectureSummary(p.slug).total, 0);
  const regionReports = list
    .flatMap((prefecture) => latestReportsIn(prefecture.slug))
    .sort((a, b) => (a.postedAt < b.postedAt ? 1 : -1))
    .slice(0, 10);

  return (
    <div className="space-y-12">
      <JsonLd
        data={itemListJsonLd(
          `${region.name}の都道府県別設置状況`,
          list.map((prefecture) => ({
            name: `${prefecture.name}の設置状況`,
            path: `/locations/${prefecture.slug}/`,
          })),
        )}
      />
      <Breadcrumbs
        items={[
          { name: "全国設置状況", path: "/locations/" },
          { name: region.name, path: `/locations/regions/${region.slug}/` },
        ]}
      />

      <header className="space-y-4">
        <h1 className="text-3xl font-bold leading-tight">
          {region.name}のアーケード版マリオカート設置状況
        </h1>
        <p className="max-w-3xl text-[15px] leading-relaxed">{region.description}</p>
        <dl className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
          <div className="flex gap-2">
            <dt className="muted">対象</dt>
            <dd className="font-semibold">{list.length}都道府県</dd>
          </div>
          <div className="flex gap-2">
            <dt className="muted">稼働報告</dt>
            <dd className="font-semibold">{installed}店</dd>
          </div>
          <div className="flex gap-2">
            <dt className="muted">報告総数</dt>
            <dd className="font-semibold">{total}件</dd>
          </div>
        </dl>
      </header>

      <section aria-labelledby="prefectures-heading">
        <h2 id="prefectures-heading" className="mb-4 text-xl font-bold">
          都道府県別
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((prefecture) => {
            const summary = prefectureSummary(prefecture.slug);
            return (
              <Link
                key={prefecture.slug}
                href={`/locations/${prefecture.slug}/`}
                className="surface rounded-2xl p-5 transition hover:border-brand-300"
              >
                <h3 className="text-[15px] font-bold">{prefecture.name}</h3>
                <p className="mt-1 text-xs muted">
                  {summary.installed > 0
                    ? `稼働報告 ${summary.installed}店／報告 ${summary.total}件`
                    : "報告募集中"}
                </p>
                <p className="mt-2 text-sm leading-relaxed">{prefecture.note}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="reports-heading">
        <h2 id="reports-heading" className="mb-4 text-xl font-bold">
          {region.name}の新着報告
        </h2>
        <ReportList
          reports={regionReports}
          showPrefecture
          emptyMessage={`${region.name}の報告はまだありません。この地方のゲームセンターを訪問された方は、ぜひ状況をお寄せください。`}
        />
      </section>

      <section aria-labelledby="other-regions-heading">
        <h2 id="other-regions-heading" className="mb-4 text-xl font-bold">
          他の地方
        </h2>
        <ul className="flex flex-wrap gap-2 text-sm">
          {regions
            .filter((r) => r.slug !== slug)
            .map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/locations/regions/${other.slug}/`}
                  className="surface inline-flex rounded-full px-4 py-2 hover:border-brand-300"
                >
                  {other.name}
                </Link>
              </li>
            ))}
        </ul>
      </section>
    </div>
  );
}
