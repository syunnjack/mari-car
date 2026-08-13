import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AiSummary } from "@/components/AiSummary";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqBlock } from "@/components/FaqBlock";
import { JsonLd } from "@/components/JsonLd";
import { ReportList } from "@/components/ReportList";
import { chains } from "@/data/chains";
import { activeGames } from "@/data/games";
import { prefectureBySlug, prefectures, regionBySlug, prefecturesInRegion } from "@/data/prefectures";
import { prefectureJsonLd } from "@/lib/jsonld";
import { latestReportsIn, prefectureSummary } from "@/lib/reports";
import { absoluteUrl, openGraphFor, siteUpdatedAt } from "@/lib/site";

type Params = { prefecture: string };

export function generateStaticParams(): Params[] {
  return prefectures.map((prefecture) => ({ prefecture: prefecture.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { prefecture: slug } = await params;
  const prefecture = prefectureBySlug.get(slug);
  if (!prefecture) return {};

  const summary = prefectureSummary(slug);
  const title = `${prefecture.name}のアーケード版マリオカート設置状況｜ゲームセンター情報`;
  const description =
    summary.installed > 0
      ? `${prefecture.name}でアーケード版マリオカートが稼働しているゲームセンターの情報。利用者からの稼働報告${summary.installed}店・報告総数${summary.total}件を掲載しています。`
      : `${prefecture.name}のアーケード版マリオカート（マリオカート アーケードグランプリ）設置状況。現在このエリアの稼働報告を募集しています。設置状況の確実な調べ方もあわせて掲載。`;

  return {
    title,
    description,
    alternates: { canonical: `/locations/${slug}/` },
    openGraph: openGraphFor({
      title,
      description,
      path: absoluteUrl(`/locations/${slug}/`),
    }),
  };
}

export default async function PrefecturePage({ params }: { params: Promise<Params> }) {
  const { prefecture: slug } = await params;
  const prefecture = prefectureBySlug.get(slug);
  if (!prefecture) notFound();

  const region = regionBySlug.get(prefecture.region);
  const summary = prefectureSummary(slug);
  const list = latestReportsIn(slug);
  const neighbours = prefecturesInRegion(prefecture.region).filter((p) => p.slug !== slug);
  const mainGame = activeGames[0];

  const faq = [
    {
      q: `${prefecture.name}でアーケード版マリオカートが遊べるゲームセンターはありますか？`,
      a:
        summary.installed > 0
          ? `本サイトには、${prefecture.name}で稼働を確認したという報告が${summary.installed}店分寄せられています。ただし設置状況は店舗の判断で変わるため、訪問前に店舗へ直接確認することをおすすめします。`
          : `${prefecture.name}については、現時点で本サイトに稼働報告が寄せられていません。報告が無いことは設置が無いことを意味しません。${prefecture.note}このエリアの店舗に問い合わせるか、訪問された際に報告をお寄せいただけると助かります。`,
    },
    {
      q: `${prefecture.name}で設置店舗を探すにはどうすればいいですか？`,
      a: `確実なのは店舗への直接の問い合わせです。当たりをつける段階では、${prefecture.capital}周辺の大型アミューズメント施設や、幹線道路沿いのロードサイド店から探すと効率的です。店舗の公式SNSで「マリオカート」を検索すると、設置・撤去の投稿が見つかることもあります。`,
    },
    {
      q: "1プレイの料金はいくらですか？",
      a: "100〜200円程度が目安です。アーケードゲームの料金は各店舗が自由に設定できるため、同じ県内でも店舗によって異なります。正確な金額は店頭表示を確認してください。",
    },
  ];

  return (
    <div className="space-y-12">
      <JsonLd data={prefectureJsonLd(prefecture)} />
      <Breadcrumbs
        items={[
          { name: "全国設置状況", path: "/locations/" },
          { name: region?.name ?? "地方", path: `/locations/regions/${prefecture.region}/` },
          { name: prefecture.name, path: `/locations/${prefecture.slug}/` },
        ]}
      />

      <header className="space-y-4">
        <p className="text-xs muted">
          {region?.name}／{prefecture.reading}
        </p>
        <h1 className="text-3xl font-bold leading-tight">
          {prefecture.name}のアーケード版マリオカート設置状況
        </h1>
        <p className="max-w-3xl text-[15px] leading-relaxed">
          {prefecture.name}のゲームセンターで、アーケード版マリオカート
          （{mainGame?.name} ほか）が稼働しているかどうかの情報をまとめています。
          {prefecture.note}
        </p>
      </header>

      <AiSummary
        definition={`${prefecture.name}のアーケード版マリオカート設置状況とは、県内のゲームセンターにマリオカート アーケードグランプリの筐体が稼働しているかどうかの状態のことで、本サイトでは利用者からの訪問報告をもとに掲載しています。`}
        points={[
          `稼働報告のある店舗：${summary.installed}店`,
          `撤去報告のある店舗：${summary.removed}店`,
          `報告総数：${summary.total}件`,
          `最終報告日：${summary.latestPostedAt ?? "報告なし"}`,
          `探す起点：${prefecture.capital}周辺の大型施設／幹線道路沿いのロードサイド店`,
          "確実な確認方法は店舗への直接の問い合わせ",
        ]}
        sourceNote="出典：本サイトに寄せられた利用者報告。公式に確認された一覧ではありません。"
        updatedAt={summary.latestPostedAt ?? siteUpdatedAt}
      />

      <section aria-labelledby="reports-heading">
        <h2 id="reports-heading" className="mb-4 text-xl font-bold">
          {prefecture.name}の店舗報告
        </h2>
        <ReportList
          reports={list}
          emptyMessage={`${prefecture.name}の報告はまだありません。稼働していた場合も、撤去されていた場合も、報告いただけると同じ地域のプレイヤーの役に立ちます。`}
        />
      </section>

      <section className="surface rounded-2xl p-6">
        <h2 className="text-lg font-bold">{prefecture.name}で探すときの手順</h2>
        <ol className="mt-4 space-y-3 text-sm leading-relaxed">
          <li>
            <span className="font-semibold">1. {prefecture.capital}周辺から当たる</span>
            <br />
            大型のアミューズメント施設ほど、大型のレースゲーム筐体を置くフロア面積があります。
            県内で最も候補が多いのは県庁所在地周辺です。
          </li>
          <li>
            <span className="font-semibold">2. チェーンの公式サイトで店舗を確認する</span>
            <br />
            <Link href="/chains/" className="link-underline">
              主要チェーン一覧
            </Link>
            から、{prefecture.name}内の店舗を確認できます。
          </li>
          <li>
            <span className="font-semibold">3. 店舗に電話で確認する</span>
            <br />
            「マリオカート アーケードグランプリDXは稼働していますか」「何台連結ですか」の
            2点を聞けば、対戦目的でも空振りしません。
          </li>
          <li>
            <span className="font-semibold">4. 結果を報告する</span>
            <br />
            確認した内容を
            <Link href="/report/" className="link-underline">
              報告フォーム
            </Link>
            から共有すると、次に探す人の手間が減ります。
          </li>
        </ol>
      </section>

      <section aria-labelledby="chains-heading">
        <h2 id="chains-heading" className="mb-4 text-xl font-bold">
          {prefecture.name}で候補になるチェーン
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {chains.map((chain) => (
            <li key={chain.slug}>
              <Link
                href={`/chains/${chain.slug}/`}
                className="surface block rounded-2xl p-4 text-sm transition hover:border-brand-300"
              >
                <span className="font-semibold">{chain.name}</span>
                <p className="mt-1 text-xs muted">{chain.operator}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs muted">
          チェーンに加盟していること自体は、その店舗に筐体があることを意味しません。
          設置は各店舗の判断によります。
        </p>
      </section>

      {neighbours.length > 0 && (
        <section aria-labelledby="neighbours-heading">
          <h2 id="neighbours-heading" className="mb-4 text-xl font-bold">
            {region?.name}の他の都道府県
          </h2>
          <ul className="flex flex-wrap gap-2 text-sm">
            {neighbours.map((neighbour) => {
              const neighbourSummary = prefectureSummary(neighbour.slug);
              return (
                <li key={neighbour.slug}>
                  <Link
                    href={`/locations/${neighbour.slug}/`}
                    className="surface inline-flex items-center gap-2 rounded-full px-4 py-2 hover:border-brand-300"
                  >
                    <span>{neighbour.name}</span>
                    <span className="text-xs muted">
                      {neighbourSummary.installed > 0
                        ? `稼働${neighbourSummary.installed}店`
                        : "報告なし"}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <FaqBlock faq={faq} title={`${prefecture.name}の設置状況についてよくある質問`} />

      <section className="surface rounded-2xl p-6">
        <h2 className="text-lg font-bold">{prefecture.name}の情報を投稿する</h2>
        <p className="mt-3 text-sm leading-relaxed">
          店舗名と訪問日だけでも構いません。撤去されていたという情報も、
          同じくらい役に立ちます。
        </p>
        <Link
          href="/report/"
          className="mt-4 inline-flex rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
        >
          {prefecture.name}の設置情報を報告する
        </Link>
      </section>
    </div>
  );
}
