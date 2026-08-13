import Link from "next/link";
import { siteConfig } from "@/lib/site";

const navigation = [
  { href: "/locations/", label: "全国設置状況" },
  { href: "/games/", label: "作品" },
  { href: "/courses/", label: "コース攻略" },
  { href: "/techniques/", label: "テクニック" },
  { href: "/characters/", label: "キャラ" },
  { href: "/items/", label: "アイテム" },
  { href: "/guide/", label: "はじめての人へ" },
];

export function Header() {
  return (
    <header
      className="sticky top-0 z-30 border-b backdrop-blur"
      style={{
        borderColor: "var(--border)",
        background: "color-mix(in srgb, var(--background) 88%, transparent)",
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="text-lg font-bold tracking-tight">{siteConfig.name}</span>
          <span className="text-[10px] muted tracking-[0.18em]">MARI-CAR</span>
        </Link>
        <nav
          aria-label="メインナビゲーション"
          className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm"
        >
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="muted hover:text-brand-600">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3 text-sm">
          <Link href="/search/" className="muted hover:text-brand-600">
            検索
          </Link>
          <Link
            href="/report/"
            className="rounded-full bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
          >
            設置情報を報告
          </Link>
        </div>
      </div>
    </header>
  );
}
