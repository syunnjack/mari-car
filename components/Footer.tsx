import Link from "next/link";
import { siteConfig, siteUpdatedAt } from "@/lib/site";
import { prefectures } from "@/data/prefectures";
import { totalReportCount } from "@/lib/reports";

const columns = [
  {
    title: "設置状況を探す",
    links: [
      { href: "/locations/", label: "全国の設置状況" },
      { href: "/chains/", label: "チェーン別に探す" },
      { href: "/ranking/", label: "都道府県ランキング" },
      { href: "/reports/", label: "新着の稼働報告" },
    ],
  },
  {
    title: "攻略・資料",
    links: [
      { href: "/games/", label: "アーケード作品一覧" },
      { href: "/courses/", label: "コースタイプ別攻略" },
      { href: "/techniques/", label: "テクニック" },
      { href: "/characters/", label: "キャラクター" },
      { href: "/items/", label: "アイテム" },
      { href: "/glossary/", label: "用語集" },
    ],
  },
  {
    title: "投稿・運営",
    links: [
      { href: "/report/", label: "設置情報を報告する" },
      { href: "/guide/", label: "はじめての人へ" },
      { href: "/guidelines/", label: "投稿ガイドライン" },
      { href: "/about/", label: "このサイトについて" },
      { href: "/privacy/", label: "プライバシーポリシー" },
    ],
  },
  {
    title: "データ・AI向け",
    links: [
      { href: "/data/", label: "オープンデータ" },
      { href: "/llms.txt", label: "llms.txt" },
      { href: "/feed.xml", label: "RSS" },
      { href: "/sitemap.xml", label: "サイトマップ" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-20 border-t" style={{ borderColor: "var(--border)" }}>
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="mb-3 text-sm font-bold">{column.title}</h2>
              <ul className="space-y-1.5 text-sm">
                {column.links.map((link) => (
                  <li key={link.href}>
                    {link.href.startsWith("/llms") ||
                    link.href.startsWith("/feed") ||
                    link.href.startsWith("/sitemap") ? (
                      <a href={link.href} className="muted hover:text-brand-600">
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className="muted hover:text-brand-600">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <nav aria-label="都道府県から探す" className="mt-10">
          <h2 className="mb-3 text-sm font-bold">都道府県から設置状況を探す</h2>
          <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
            {prefectures.map((prefecture) => (
              <li key={prefecture.slug}>
                <Link
                  href={`/locations/${prefecture.slug}/`}
                  className="muted hover:text-brand-600"
                >
                  {prefecture.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div
          className="mt-10 border-t pt-6 text-xs muted"
          style={{ borderColor: "var(--border)" }}
        >
          <p className="mb-2">
            {siteConfig.name}は、ゲームセンターで遊べるアーケード版マリオカートの
            全国47都道府県の筐体設置・稼働状況を、利用者からの報告（現在
            {totalReportCount}件）で共有するコミュニティサイトです。 掲載内容の最終更新日：
            {siteUpdatedAt}
          </p>
          <p className="mb-2">
            設置状況は店舗の判断でいつでも変わります。掲載情報は訪問時点の報告であり、
            現在の稼働を保証するものではありません。確実な確認は店舗への直接のお問い合わせをお願いします。
          </p>
          <p className="mb-2">
            本サイトは非公式のファンサイトです。任天堂株式会社および
            株式会社バンダイナムコアミューズメントとは一切関係がありません。
            「マリオカート」は任天堂株式会社の登録商標です。
          </p>
          <p>© {new Date().getFullYear()} {siteConfig.name}</p>
        </div>
      </div>
    </footer>
  );
}
