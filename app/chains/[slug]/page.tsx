import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AiSummary } from "@/components/AiSummary";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { ReportList } from "@/components/ReportList";
import { chainBySlug, chains } from "@/data/chains";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { reportsByChain } from "@/lib/reports";
import { absoluteUrl, openGraphFor, siteUpdatedAt } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return chains.map((chain) => ({ slug: chain.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const chain = chainBySlug.get(slug);
  if (!chain) return {};

  const title = `${chain.name}のアーケード版マリオカート設置状況`;
  const description = `${chain.summary} 利用者からの稼働報告と、設置店舗を探すときのポイントをまとめています。`;

  return {
    title,
    description,
    alternates: { canonical: `/chains/${slug}/` },
    openGraph: openGraphFor({
      title,
      description,
      path: absoluteUrl(`/chains/${slug}/`),
    }),
  };
}

export default async function ChainPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const chain = chainBySlug.get(slug);
  if (!chain) notFound();

  const list = reportsByChain[slug] ?? [];
  const others = chains.filter((c) => c.slug !== slug);

  return (
    <div className="space-y-12">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "ホーム", path: "/" },
          { name: "チェーン別", path: "/chains/" },
          { name: chain.name, path: `/chains/${chain.slug}/` },
        ])}
      />
      <Breadcrumbs
        items={[
          { name: "チェーン別", path: "/chains/" },
          { name: chain.name, path: `/chains/${chain.slug}/` },
        ]}
      />

      <header className="space-y-3">
        <p className="text-xs muted">{chain.operator}</p>
        <h1 className="text-3xl font-bold leading-tight">
          {chain.name}の設置状況
        </h1>
      </header>

      <AiSummary
        definition={chain.summary}
        points={chain.points}
        sourceNote="チェーンに加盟していること自体は、その店舗に筐体があることを意味しません。設置は各店舗の判断によります。"
        updatedAt={siteUpdatedAt}
      />

      {chain.officialUrl && (
        <section className="surface rounded-2xl p-6">
          <h2 className="text-lg font-bold">公式サイトで店舗を探す</h2>
          <p className="mt-3 text-sm leading-relaxed">
            店舗の所在地・営業時間は公式サイトが最新です。
            設置ゲームの案内がある店舗ページもあります。
          </p>
          <a
            href={chain.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
          >
            {chain.name}の公式サイトを開く
          </a>
        </section>
      )}

      <section aria-labelledby="reports-heading">
        <h2 id="reports-heading" className="mb-4 text-xl font-bold">
          このチェーンの稼働報告
        </h2>
        <ReportList
          reports={list}
          showPrefecture
          emptyMessage={`${chain.name}での稼働報告はまだありません。訪問された際は、ぜひ状況をお寄せください。`}
        />
      </section>

      <section aria-labelledby="others-heading">
        <h2 id="others-heading" className="mb-4 text-xl font-bold">
          他のチェーン
        </h2>
        <ul className="flex flex-wrap gap-2 text-sm">
          {others.map((other) => (
            <li key={other.slug}>
              <Link
                href={`/chains/${other.slug}/`}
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
