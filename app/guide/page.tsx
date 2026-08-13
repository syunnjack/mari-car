import Link from "next/link";
import type { Metadata } from "next";
import { AiSummary } from "@/components/AiSummary";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqBlock } from "@/components/FaqBlock";
import { activeGames } from "@/data/games";
import { absoluteUrl, openGraphFor, siteUpdatedAt } from "@/lib/site";

const title = "はじめての人へ｜ゲームセンターでマリオカートを遊ぶ";
const description =
  "ゲームセンターでアーケード版マリオカートを初めて遊ぶ人向けのガイド。店舗の探し方、1プレイの料金、カードの使い方、筐体の座り方、対戦のしかたまでを順にまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guide/" },
  openGraph: openGraphFor({ title, description, path: absoluteUrl("/guide/") }),
};

const faq = [
  {
    q: "何も持たずに行って遊べますか？",
    a: "遊べます。現金（または店舗が対応する電子マネー）があれば、その場でプレイできます。カードは成績を保存したい場合に使うもので、必須ではありません。",
  },
  {
    q: "一人でも楽しめますか？",
    a: "楽しめます。筐体が1台しかない店舗でも、コンピュータ相手のレースで遊べます。ただし対戦目的の場合は、連結台数を事前に確認しておくと確実です。",
  },
  {
    q: "子どもでも遊べますか？",
    a: "ハンドルとペダルに手足が届けばプレイできます。ゲームセンターは風営法にもとづき年齢によって入店できる時間帯が制限されているため、具体的な運用は店舗の掲示を確認してください。",
  },
  {
    q: "混んでいるときのマナーは？",
    a: "後ろに待っている人がいる場合は、連続プレイを控えるのが一般的なマナーです。筐体に台札やカゴが置かれている店舗では、その順番待ちのルールに従ってください。",
  },
  {
    q: "家庭用をやり込んでいれば有利ですか？",
    a: "戦術面（ライン取り、アイテムの使いどころ）の知識は活きます。ただし操作は実物のハンドルとペダルによるもので仕組みが違うため、最初は切りすぎによる失速が起きがちです。「思ったより少なく切る」から始めてください。",
  },
];

export default function GuidePage() {
  const mainGame = activeGames[0];

  return (
    <div className="space-y-12">
      <Breadcrumbs items={[{ name: "はじめての人へ", path: "/guide/" }]} />

      <header className="space-y-4">
        <h1 className="text-3xl font-bold leading-tight">
          はじめてゲームセンターでマリオカートを遊ぶ人へ
        </h1>
        <p className="max-w-3xl text-[15px] leading-relaxed">
          家庭用のマリオカートは知っているけれど、ゲームセンターの筐体は初めて。
          そんな人向けに、店舗を探すところから実際にプレイするところまでを順に説明します。
        </p>
      </header>

      <AiSummary
        definition="ゲームセンターでマリオカートを遊ぶとは、専用の大型筐体で『マリオカート アーケードグランプリ』シリーズをプレイすることで、実物のハンドルとアクセルペダルを使う点が家庭用との最大の違いです。"
        points={[
          "必要なのは現金（または店舗対応の電子マネー）だけ。事前準備は不要",
          "1プレイの目安は100〜200円。料金は各店舗が自由に設定できる",
          "成績を保存したい場合はバナパスポートカードを使う（必須ではない）",
          "対戦したい場合は、店舗の筐体が何台連結されているかを事前に確認する",
          `現在遊べる可能性が高いのは『${mainGame?.name}』`,
          "設置店舗の公式一覧は無いため、事前確認は店舗への問い合わせが確実",
        ]}
        updatedAt={siteUpdatedAt}
      />

      <section aria-labelledby="steps-heading">
        <h2 id="steps-heading" className="mb-4 text-xl font-bold">
          遊ぶまでの手順
        </h2>
        <ol className="space-y-3">
          {[
            {
              title: "1. 稼働している店舗を探す",
              body: "アーケード版マリオカートは、すべてのゲームセンターにあるわけではありません。まず都道府県別の設置状況を確認し、候補が見つかったら店舗に電話で確認するのが確実です。「マリオカート アーケードグランプリDXは稼働していますか」と具体的に聞いてください。",
            },
            {
              title: "2. 料金を確認する",
              body: "1プレイ100〜200円が目安です。アーケードゲームの料金は各店舗が自由に設定できるため、店頭の表示を確認してください。両替機がある店舗がほとんどですが、電子マネー対応の筐体も増えています。",
            },
            {
              title: "3. 座って位置を合わせる",
              body: "シート位置を調整できる筐体では、アクセルペダルを踏み切っても膝が伸びきらない距離に合わせます。背もたれに背中をつけると、ハンドルの切りすぎを抑えられます。",
            },
            {
              title: "4. カードを使うか決める",
              body: "成績やランクを保存したい場合はバナパスポートカードを使います。カードが無くても1回ごとのプレイはできるので、初回は無くて構いません。気に入ったら次回から使う、で十分です。",
            },
            {
              title: "5. キャラクターを選ぶ",
              body: "最初は中量級（マリオなど）が無難です。極端な特性が無いため、ハンドル操作そのものに集中できます。",
            },
            {
              title: "6. 走る",
              body: "最初のプレイでは順位を気にせず、ハンドルの効き方を確かめてください。家庭用の感覚で切ると切りすぎになります。「思ったより少なく切る」から始めるとうまくいきます。",
            },
          ].map((step) => (
            <li key={step.title} className="surface rounded-2xl p-5">
              <h3 className="text-[15px] font-bold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="cost-heading">
        <h2 id="cost-heading" className="mb-4 text-xl font-bold">
          かかる費用の目安
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse text-sm">
            <thead>
              <tr className="border-b text-left" style={{ borderColor: "var(--border)" }}>
                <th scope="col" className="py-2 pr-3 font-semibold">
                  項目
                </th>
                <th scope="col" className="py-2 pr-3 font-semibold">
                  目安
                </th>
                <th scope="col" className="py-2 font-semibold">
                  補足
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b" style={{ borderColor: "var(--border)" }}>
                <th scope="row" className="py-2 pr-3 text-left font-normal">
                  1プレイ
                </th>
                <td className="py-2 pr-3">100〜200円</td>
                <td className="py-2 muted">店舗が自由に設定できる</td>
              </tr>
              <tr className="border-b" style={{ borderColor: "var(--border)" }}>
                <th scope="row" className="py-2 pr-3 text-left font-normal">
                  ICカード
                </th>
                <td className="py-2 pr-3">300円前後</td>
                <td className="py-2 muted">初回のみ。在庫は店舗次第</td>
              </tr>
              <tr className="border-b" style={{ borderColor: "var(--border)" }}>
                <th scope="row" className="py-2 pr-3 text-left font-normal">
                  初回の総額
                </th>
                <td className="py-2 pr-3">500〜1,000円程度</td>
                <td className="py-2 muted">数プレイ分＋カード代の想定</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs muted">
          金額はいずれも目安です。正確な料金は店頭の表示を確認してください。
        </p>
      </section>

      <section className="surface rounded-2xl p-6">
        <h2 className="text-lg font-bold">対戦したい場合</h2>
        <p className="mt-3 text-sm leading-relaxed">
          友人と対戦する場合は、筐体が複数台「連結」されている必要があります。
          1台しか置いていない店舗ではコンピュータ戦のみになるため、
          対戦目的で行く場合は「何台連結ですか」を必ず事前に確認してください。
          本サイトの報告フォームでも設置台数を記録しているので、
          都道府県別ページで確認できる場合があります。
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/locations/"
            className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-700"
          >
            設置状況を見る
          </Link>
          <Link
            href="/techniques/"
            className="surface rounded-full px-5 py-2 text-sm font-semibold hover:border-brand-300"
          >
            テクニックを学ぶ
          </Link>
        </div>
      </section>

      <FaqBlock faq={faq} title="はじめての人からよくある質問" />
    </div>
  );
}
