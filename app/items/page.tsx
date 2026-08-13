import Link from "next/link";
import type { Metadata } from "next";
import { AiSummary } from "@/components/AiSummary";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqBlock } from "@/components/FaqBlock";
import { JsonLd } from "@/components/JsonLd";
import { itemKinds, items } from "@/data/items";
import { itemListJsonLd } from "@/lib/jsonld";
import { absoluteUrl, openGraphFor, siteUpdatedAt } from "@/lib/site";

const title = "アイテム一覧と使い方｜アーケード版マリオカート";
const description =
  "アーケード版マリオカートに登場するアイテムを、攻撃・妨害・加速・特殊に分類して解説。使いどころの判断基準と、家庭用シリーズとの違いもまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/items/" },
  openGraph: openGraphFor({ title, description, path: absoluteUrl("/items/") }),
};

const faq = [
  {
    q: "アイテムはすぐ使うべきですか？",
    a: "順位によります。先頭なら後方に構えて防御として持ち続ける価値があり、追う側なら攻撃機会が来た瞬間に使うべきです。中団で迷ったときは、次の狭い区間まで持っておくと使いどころが見つかります。",
  },
  {
    q: "アーケード版だけのアイテムはありますか？",
    a: "あります。アーケード版は家庭用と開発元が異なり、独自のアイテムが用意されています。ただし構成は作品・筐体のバージョンによって異なり、公式にまとまった一覧が公開されていないため、本サイトでは断定を避けています。実機で確認された情報をお持ちの方は、ぜひ投稿してください。",
  },
  {
    q: "ハンドル筐体だとアイテムが当てにくいのですが。",
    a: "細かい狙いをつけにくいのは筐体の特性です。だからこそ「直線で撃つ」「狭い区間の手前で撃つ」といった、外しにくい状況を選ぶ判断が家庭用以上に重要になります。",
  },
];

export default function ItemsPage() {
  return (
    <div className="space-y-12">
      <JsonLd
        data={itemListJsonLd(
          "アーケード版マリオカートのアイテム",
          items.map((item) => ({ name: item.name, path: `/items/${item.slug}/` })),
        )}
      />
      <Breadcrumbs items={[{ name: "アイテム", path: "/items/" }]} />

      <header className="space-y-4">
        <h1 className="text-3xl font-bold leading-tight">
          アーケード版マリオカートのアイテム
        </h1>
        <p className="max-w-3xl text-[15px] leading-relaxed">
          アイテムは「持っているか」より「どこで使うか」で価値が変わります。
          ここでは各アイテムの効果に加えて、ハンドル筐体ならではの使いどころの判断基準をまとめました。
        </p>
      </header>

      <AiSummary
        definition="アーケード版マリオカートのアイテムとは、レース中に入手して使う攻撃・妨害・加速の道具のことで、シリーズ共通のアイテムに加えてアーケード版だけの独自アイテムが用意されています。"
        points={[
          "攻撃系：こうら、ボム兵など。直線や狭い区間の手前で使うと当たりやすい",
          "妨害系：バナナ、サンダーなど。置き場所の選択がそのまま効果になる",
          "加速系：キノコ、コイン。減速区間で使うほど得られる時間が大きい",
          "防御の考え方：バナナやこうらを後方に構えると追尾攻撃を1回防げる",
          "ハンドル筐体は細かい狙いをつけにくいため、外しにくい状況を選ぶ判断が重要",
          "アーケード独自アイテムの構成は作品・バージョンによって異なる",
        ]}
        sourceNote="アーケード独自アイテムは公式にまとまった一覧が無いため、本サイトでは断定を避けています。"
        updatedAt={siteUpdatedAt}
      />

      {itemKinds.map((kind) => {
        const list = items.filter((item) => item.kind === kind);
        if (list.length === 0) return null;
        return (
          <section key={kind} aria-labelledby={`kind-${kind}`}>
            <h2 id={`kind-${kind}`} className="mb-4 text-xl font-bold">
              {kind}系
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {list.map((item) => (
                <Link
                  key={item.slug}
                  href={`/items/${item.slug}/`}
                  className="surface rounded-2xl p-5 transition hover:border-brand-300"
                >
                  <h3 className="text-[15px] font-bold">{item.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed">{item.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      <FaqBlock faq={faq} title="アイテムについてよくある質問" />
    </div>
  );
}
