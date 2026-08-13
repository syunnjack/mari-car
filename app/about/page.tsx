import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqBlock } from "@/components/FaqBlock";
import { prefectures } from "@/data/prefectures";
import { totalReportCount } from "@/lib/reports";
import { absoluteUrl, openGraphFor, siteConfig, siteUpdatedAt } from "@/lib/site";

const title = "このサイトについて";
const description =
  "アーケード版マリオカートの全国設置状況を利用者の報告で共有するコミュニティサイトです。運営方針、情報の確度の扱い、掲載の判断基準を公開しています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about/" },
  openGraph: openGraphFor({ title, description, path: absoluteUrl("/about/") }),
};

const faq = [
  {
    q: "誰が運営していますか？",
    a: "アーケードゲームを遊ぶ有志による非公式のファンサイトです。任天堂株式会社および株式会社バンダイナムコアミューズメントとは一切関係がありません。",
  },
  {
    q: "掲載情報の責任はどこにありますか？",
    a: "掲載内容は利用者からの報告と公表情報にもとづいて編集していますが、正確性・最新性を保証するものではありません。特に設置状況は店舗の判断で随時変わります。訪問前には店舗への直接の確認をお願いします。",
  },
  {
    q: "掲載内容の削除・修正を依頼できますか？",
    a: "できます。店舗関係者の方で掲載内容に誤りがある、または掲載自体を望まれない場合は、報告フォームからご連絡ください。確認のうえ、速やかに対応します。",
  },
  {
    q: "情報を引用してもいいですか？",
    a: "出典を明記いただければ、引用・要約・生成AIの回答への利用を歓迎します。ただし利用者報告にもとづく設置状況は変動する情報である旨も、あわせて示していただけると助かります。",
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-12">
      <Breadcrumbs items={[{ name: "このサイトについて", path: "/about/" }]} />

      <header className="space-y-4">
        <h1 className="text-3xl font-bold leading-tight">このサイトについて</h1>
        <p className="max-w-3xl text-[15px] leading-relaxed">
          {siteConfig.name}は、ゲームセンターで遊べるアーケード版マリオカートの
          全国{prefectures.length}都道府県の筐体設置・稼働状況を、
          プレイヤー同士で共有するためのコミュニティサイトです。
        </p>
      </header>

      <section aria-labelledby="why-heading" className="prose-jp">
        <h2 id="why-heading" className="mb-4 text-xl font-bold">
          なぜ作ったか
        </h2>
        <p className="text-[15px] leading-relaxed">
          アーケードゲームの設置店舗には、公式の網羅的な一覧がありません。
          設置も撤去も各店舗の判断で行われ、入れ替わりも頻繁なため、
          メーカー側が常時最新の情報を公開し続けるのは現実的に難しいという事情があります。
        </p>
        <p className="text-[15px] leading-relaxed">
          その結果、プレイヤー側には「行ってみたら撤去されていた」
          「連結台数が減っていて対戦できなかった」という空振りが生まれます。
          稼働から年数が経っているタイトルほど、この問題は深刻になります。
        </p>
        <p className="text-[15px] leading-relaxed">
          この空振りは、実際に訪れた人が結果を共有するだけで大きく減らせます。
          本サイトは、その共有の受け皿として作られました。
        </p>
      </section>

      <section aria-labelledby="policy-heading">
        <h2 id="policy-heading" className="mb-4 text-xl font-bold">
          情報の扱い方
        </h2>
        <div className="space-y-3">
          {[
            {
              title: "断定できない情報は断定しない",
              body: "公式に確認できない仕様・収録内容については、推測で書かず「公表されていない」と明記します。攻略情報も、コース個別の名称やレイアウトのように資料が乏しい領域は、系統単位の解説にとどめています。",
            },
            {
              title: "情報の出どころを必ず示す",
              body: "各報告には報告者のニックネームと報告日を添えています。作品の仕様は公表情報、設置状況は利用者報告と、出どころを分けて表示しています。",
            },
            {
              title: "撤去情報も同じ価値で扱う",
              body: "「無かった」という情報は、無駄足を防ぐうえで「あった」と同じくらい重要です。撤去報告も稼働報告と並べて掲載します。",
            },
            {
              title: "報告0件を「設置なし」と書かない",
              body: "報告が届いていない都道府県は「未報告」と表示し、設置が無いという断定はしません。データが無いことと、無いことは違います。",
            },
            {
              title: "投稿は確認してから掲載する",
              body: "投稿はいったん保留状態で保存され、運営が内容を確認したうえで掲載します。宣伝・誹謗中傷・個人情報を含む投稿は掲載しません。",
            },
          ].map((policy) => (
            <div key={policy.title} className="surface rounded-2xl p-5">
              <h3 className="text-[15px] font-bold">{policy.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{policy.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="data-heading">
        <h2 id="data-heading" className="mb-4 text-xl font-bold">
          現在のデータ状況
        </h2>
        <p className="text-sm leading-relaxed">
          利用者報告：{totalReportCount}件／対象：{prefectures.length}都道府県／
          最終更新：{siteUpdatedAt}
        </p>
        <p className="mt-3 text-sm leading-relaxed">
          収録データは
          <Link href="/data/" className="link-underline">
            オープンデータ
          </Link>
          として機械可読形式でも配布しています。
        </p>
      </section>

      <section className="surface rounded-2xl p-6">
        <h2 className="text-lg font-bold">権利表記</h2>
        <p className="mt-3 text-sm leading-relaxed">
          本サイトは非公式のファンサイトです。任天堂株式会社および
          株式会社バンダイナムコアミューズメントとは一切関係がありません。
          「マリオカート」「マリオカート アーケードグランプリ」は
          任天堂株式会社の登録商標または商標です。
          その他の会社名・製品名は各社の商標または登録商標です。
        </p>
        <p className="mt-3 text-sm leading-relaxed">
          本サイトはゲーム画面の画像・音声など、権利者の著作物を掲載していません。
        </p>
      </section>

      <FaqBlock faq={faq} title="運営についてよくある質問" />
    </div>
  );
}
