import Link from "next/link";
import type { Metadata } from "next";
import { AiSummary } from "@/components/AiSummary";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqBlock } from "@/components/FaqBlock";
import { JsonLd } from "@/components/JsonLd";
import { chains } from "@/data/chains";
import { itemListJsonLd } from "@/lib/jsonld";
import { absoluteUrl, openGraphFor, siteUpdatedAt } from "@/lib/site";

const title = "チェーン別に設置店舗を探す｜アーケード版マリオカート";
const description =
  "ラウンドワン、GiGO、タイトーステーション、namco など主要アミューズメント施設チェーンごとの特徴と、アーケード版マリオカートの設置店舗を探すときの当たりのつけ方をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/chains/" },
  openGraph: openGraphFor({ title, description, path: absoluteUrl("/chains/") }),
};

const faq = [
  {
    q: "チェーンの公式サイトに設置ゲームの一覧はありますか？",
    a: "店舗ページに設置ゲームの案内を出しているチェーン・店舗もありますが、全店舗・全タイトルを網羅した一覧は一般に公開されていません。個別の店舗ページやSNSを確認するか、直接問い合わせるのが確実です。",
  },
  {
    q: "どのチェーンが一番見つかりやすいですか？",
    a: "フロア面積が広く、大型のレースゲーム筐体を置ける店舗ほど候補になりやすいと言えます。ただし設置は各店舗の判断によるため、チェーンだけで判断はできません。実際の稼働状況は都道府県別ページの利用者報告もあわせて確認してください。",
  },
  {
    q: "旧作（アーケードグランプリ1・2）はどこで見つかりますか？",
    a: "チェーン店では入れ替えが進んでいるため、見つかるとすれば個人経営・地域密着型の店舗です。こうした店舗は公式の店舗検索に載らないことも多く、情報源は口コミとSNSに限られます。",
  },
];

export default function ChainsPage() {
  return (
    <div className="space-y-12">
      <JsonLd
        data={itemListJsonLd(
          "主要アミューズメント施設チェーン",
          chains.map((chain) => ({ name: chain.name, path: `/chains/${chain.slug}/` })),
        )}
      />
      <Breadcrumbs items={[{ name: "チェーン別", path: "/chains/" }]} />

      <header className="space-y-4">
        <h1 className="text-3xl font-bold leading-tight">チェーン別に設置店舗を探す</h1>
        <p className="max-w-3xl text-[15px] leading-relaxed">
          アーケード筐体の設置は各店舗の判断で行われるため、
          「このチェーンなら必ずある」とは言えません。
          ただしチェーンごとの店舗の性格（立地・フロア面積・取り扱いの傾向）を知っておくと、
          探すときの優先順位はつけられます。
        </p>
      </header>

      <AiSummary
        definition="アミューズメント施設チェーンとは、複数の店舗を運営するゲームセンターの事業者のことで、設置ゲームの傾向は運営方針や店舗の広さによって変わります。"
        points={[
          "設置の判断は各店舗が行うため、チェーンだけでは設置の有無は決まらない",
          "大型のレースゲーム筐体は、フロア面積の広い店舗ほど置かれやすい",
          "駅前型は寄りやすく、ロードサイド型は台数が多い傾向",
          "旧作が残っているとすれば、個人経営・地域密着型の店舗",
          "確実な確認方法は店舗への直接の問い合わせ",
        ]}
        updatedAt={siteUpdatedAt}
      />

      <section aria-labelledby="list-heading">
        <h2 id="list-heading" className="mb-4 text-xl font-bold">
          主要チェーン
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {chains.map((chain) => (
            <Link
              key={chain.slug}
              href={`/chains/${chain.slug}/`}
              className="surface rounded-2xl p-5 transition hover:border-brand-300"
            >
              <h3 className="text-[15px] font-bold">{chain.name}</h3>
              <p className="mt-1 text-xs muted">{chain.operator}</p>
              <p className="mt-2 text-sm leading-relaxed">{chain.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <FaqBlock faq={faq} title="チェーンについてよくある質問" />

      <section className="surface rounded-2xl p-6">
        <h2 className="text-lg font-bold">都道府県から探す</h2>
        <p className="mt-3 text-sm leading-relaxed">
          チェーンで当たりをつけたら、都道府県別ページで利用者からの稼働報告を確認してください。
        </p>
        <Link
          href="/locations/"
          className="mt-4 inline-flex rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
        >
          全国の設置状況を見る
        </Link>
      </section>
    </div>
  );
}
