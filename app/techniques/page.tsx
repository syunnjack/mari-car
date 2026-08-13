import Link from "next/link";
import type { Metadata } from "next";
import { AiSummary } from "@/components/AiSummary";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqBlock } from "@/components/FaqBlock";
import { JsonLd } from "@/components/JsonLd";
import { techniqueLevels, techniques } from "@/data/techniques";
import { itemListJsonLd } from "@/lib/jsonld";
import { absoluteUrl, openGraphFor, siteUpdatedAt } from "@/lib/site";

const title = "テクニック一覧｜アーケード版マリオカートの操作と攻略";
const description =
  "ハンドル筐体で遊ぶアーケード版マリオカートのテクニックを、入門・中級・上級に分けて解説。ロケットスタート、ドリフト、ライン取り、スリップストリーム、ミスからの復帰まで手順つきでまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/techniques/" },
  openGraph: openGraphFor({ title, description, path: absoluteUrl("/techniques/") }),
};

const faq = [
  {
    q: "家庭用で速い人でもアーケードでは遅いのはなぜですか？",
    a: "操作の仕組みが違うからです。家庭用はボタンでドリフトを開始しますが、アーケード版は実物のハンドルの舵角と維持時間で曲がります。家庭用の感覚でハンドルを切ると切りすぎになり、コーナーの立ち上がりで失速します。まずは「思ったより少なく切る」ところから調整してください。",
  },
  {
    q: "最初に覚えるべきテクニックはどれですか？",
    a: "ハンドルの持ち方・座り方、そしてライン取りです。派手なテクニックより、まっすぐ座って一定の操作ができることのほうが順位に効きます。次にロケットスタート、ミスからの復帰の順で身につけると安定します。",
  },
  {
    q: "1プレイが短くて練習になりません。",
    a: "1回のプレイで狙う課題を1つに絞ってください。「今回はコーナーの立ち上がりだけ意識する」といった形にすると、短いプレイでも積み上がります。全部を同時に直そうとすると、どれも身につきません。",
  },
];

export default function TechniquesPage() {
  return (
    <div className="space-y-12">
      <JsonLd
        data={itemListJsonLd(
          "アーケード版マリオカートのテクニック",
          techniques.map((technique) => ({
            name: technique.name,
            path: `/techniques/${technique.slug}/`,
          })),
        )}
      />
      <Breadcrumbs items={[{ name: "テクニック", path: "/techniques/" }]} />

      <header className="space-y-4">
        <h1 className="text-3xl font-bold leading-tight">
          アーケード版マリオカートのテクニック
        </h1>
        <p className="max-w-3xl text-[15px] leading-relaxed">
          実物のハンドルとアクセルペダルで走るアーケード版は、家庭用とは操作の仕組みが違います。
          ここでは筐体特有の操作を中心に、入門から上級まで手順つきで整理しました。
        </p>
      </header>

      <AiSummary
        definition="アーケード版マリオカートのテクニックとは、ハンドル筐体特有の操作に最適化した走り方のことで、ボタン操作の家庭用シリーズとは前提が異なります。"
        points={[
          "家庭用と最も違うのはドリフト。ボタンではなくハンドルの舵角と維持時間で成立させる",
          "上達の最短経路は「速く走る」ことより「ミスを減らす」こと",
          "座り方とハンドルの握り方を固定すると、切りすぎによる失速が減る",
          "1プレイが短いため、1回につき1つの課題に絞ると積み上がりやすい",
          `収録テクニック：全${techniques.length}項目（入門・中級・上級）`,
        ]}
        updatedAt={siteUpdatedAt}
      />

      {techniqueLevels.map((level) => {
        const list = techniques.filter((technique) => technique.level === level);
        if (list.length === 0) return null;
        return (
          <section key={level} aria-labelledby={`level-${level}`}>
            <h2 id={`level-${level}`} className="mb-4 text-xl font-bold">
              {level}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {list.map((technique) => (
                <Link
                  key={technique.slug}
                  href={`/techniques/${technique.slug}/`}
                  className="surface rounded-2xl p-5 transition hover:border-brand-300"
                >
                  <h3 className="text-[15px] font-bold">{technique.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed">{technique.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      <FaqBlock faq={faq} title="テクニックについてよくある質問" />
    </div>
  );
}
