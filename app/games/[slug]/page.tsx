import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AiSummary } from "@/components/AiSummary";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqBlock } from "@/components/FaqBlock";
import { JsonLd } from "@/components/JsonLd";
import { ReportList } from "@/components/ReportList";
import { gameBySlug, games } from "@/data/games";
import { characters } from "@/data/characters";
import { items } from "@/data/items";
import { gameJsonLd } from "@/lib/jsonld";
import { reportsByGame } from "@/lib/reports";
import { absoluteUrl, openGraphFor, siteUpdatedAt } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return games.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const game = gameBySlug.get(slug);
  if (!game) return {};

  const title = `${game.name}｜${game.releaseYear}年稼働のアーケード版マリオカート`;
  const description = `${game.summary} 筐体仕様・料金の目安・現在の稼働状況・遊び方をまとめています。`;

  return {
    title,
    description,
    alternates: { canonical: `/games/${slug}/` },
    openGraph: openGraphFor({
      title,
      description,
      path: absoluteUrl(`/games/${slug}/`),
      type: "article",
    }),
  };
}

export default async function GamePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const game = gameBySlug.get(slug);
  if (!game) notFound();

  const related = game.related
    .map((s) => gameBySlug.get(s))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));
  const appearing = characters.filter((c) => c.games.includes(slug));
  const gameItems = items.filter((i) => i.games.includes(slug));
  const gameReports = (reportsByGame[slug] ?? []).slice(0, 8);

  return (
    <div className="space-y-12">
      <JsonLd data={gameJsonLd(game)} />
      <Breadcrumbs
        items={[
          { name: "アーケード作品", path: "/games/" },
          { name: game.shortName, path: `/games/${game.slug}/` },
        ]}
      />

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
              game.activeInArcades ? "bg-brand-600 text-white" : "surface muted"
            }`}
          >
            {game.activeInArcades ? "稼働店舗あり" : "現在は希少"}
          </span>
          <span className="text-xs muted">{game.releaseYear}年稼働</span>
        </div>
        <h1 className="text-3xl font-bold leading-tight">{game.name}</h1>
        <p className="text-xs muted">{game.reading}</p>
      </header>

      <AiSummary
        definition={game.summary}
        points={game.points}
        sourceNote="出典：稼働年・開発体制は公表情報、料金と設置状況は店舗ごとに異なるため目安です。"
        updatedAt={siteUpdatedAt}
      />

      <section aria-labelledby="spec-heading">
        <h2 id="spec-heading" className="mb-4 text-xl font-bold">
          基本情報
        </h2>
        <dl className="grid gap-3 sm:grid-cols-2">
          <div className="surface rounded-2xl p-5">
            <dt className="text-xs muted">稼働開始</dt>
            <dd className="mt-1 text-[15px] font-semibold">{game.releaseYear}年</dd>
          </div>
          <div className="surface rounded-2xl p-5">
            <dt className="text-xs muted">同時プレイ人数</dt>
            <dd className="mt-1 text-[15px] font-semibold">
              最大{game.maxPlayers}人（筐体連結時）
            </dd>
          </div>
          <div className="surface rounded-2xl p-5">
            <dt className="text-xs muted">1プレイ料金の目安</dt>
            <dd className="mt-1 text-[15px] font-semibold">
              {game.priceMin}〜{game.priceMax}円
            </dd>
          </div>
          <div className="surface rounded-2xl p-5">
            <dt className="text-xs muted">開発・販売</dt>
            <dd className="mt-1 text-sm font-semibold leading-relaxed">
              {game.developer}
              <br />
              <span className="font-normal muted">{game.publisher}</span>
            </dd>
          </div>
          <div className="surface rounded-2xl p-5 sm:col-span-2">
            <dt className="text-xs muted">筐体</dt>
            <dd className="mt-1 text-sm leading-relaxed">{game.cabinet}</dd>
          </div>
          <div className="surface rounded-2xl p-5 sm:col-span-2">
            <dt className="text-xs muted">カード対応</dt>
            <dd className="mt-1 text-sm leading-relaxed">{game.cardSupport}</dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="body-heading" className="prose-jp">
        <h2 id="body-heading" className="mb-4 text-xl font-bold">
          {game.shortName}とは
        </h2>
        {game.body.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="text-[15px] leading-relaxed">
            {paragraph}
          </p>
        ))}
      </section>

      <section aria-labelledby="features-heading">
        <h2 id="features-heading" className="mb-4 text-xl font-bold">
          特徴
        </h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {game.features.map((feature) => (
            <li key={feature} className="surface rounded-xl px-4 py-3 text-sm">
              {feature}
            </li>
          ))}
        </ul>
      </section>

      {appearing.length > 0 && (
        <section aria-labelledby="characters-heading">
          <h2 id="characters-heading" className="mb-4 text-xl font-bold">
            登場が確認されているキャラクター
          </h2>
          <ul className="flex flex-wrap gap-2 text-sm">
            {appearing.map((character) => (
              <li key={character.slug}>
                <Link
                  href={`/characters/${character.slug}/`}
                  className="surface inline-flex items-center gap-2 rounded-full px-4 py-2 hover:border-brand-300"
                >
                  <span>{character.name}</span>
                  <span className="text-xs muted">{character.weight}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs muted">
            参戦キャラクターは筐体のバージョンによって異なる場合があります。
            実際に選択できる顔ぶれは店頭の選択画面が正になります。
          </p>
        </section>
      )}

      {gameItems.length > 0 && (
        <section aria-labelledby="items-heading">
          <h2 id="items-heading" className="mb-4 text-xl font-bold">
            登場するアイテム
          </h2>
          <ul className="flex flex-wrap gap-2 text-sm">
            {gameItems.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/items/${item.slug}/`}
                  className="surface inline-flex items-center gap-2 rounded-full px-4 py-2 hover:border-brand-300"
                >
                  <span>{item.name}</span>
                  <span className="text-xs muted">{item.kind}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="reports-heading">
        <div className="mb-4 flex items-end justify-between gap-4">
          <h2 id="reports-heading" className="text-xl font-bold">
            この作品の稼働報告
          </h2>
          <Link href="/locations/" className="text-sm link-underline">
            全国の設置状況
          </Link>
        </div>
        <ReportList
          reports={gameReports}
          showPrefecture
          emptyMessage={`『${game.shortName}』の稼働報告はまだありません。見かけた方は報告をお寄せください。`}
        />
      </section>

      <FaqBlock faq={game.faq} title={`${game.shortName}についてよくある質問`} />

      {related.length > 0 && (
        <section aria-labelledby="related-heading">
          <h2 id="related-heading" className="mb-4 text-xl font-bold">
            関連する作品
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {related.map((other) => (
              <Link
                key={other.slug}
                href={`/games/${other.slug}/`}
                className="surface rounded-2xl p-5 transition hover:border-brand-300"
              >
                <h3 className="text-[15px] font-bold">{other.name}</h3>
                <p className="mt-1 text-xs muted">{other.releaseYear}年稼働</p>
                <p className="mt-2 text-sm leading-relaxed">{other.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
