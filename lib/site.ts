export const siteConfig = {
  name: "マリカーロケ図鑑",
  nameEn: "MARI-CAR LOCATION GUIDE",
  tagline: "アーケード版マリオカートの全国設置状況コミュニティ",
  description:
    "ゲームセンターで遊べるアーケード版マリオカート（マリオカート アーケードグランプリDX ほか）の全国47都道府県の筐体設置・稼働状況を、利用者の報告で共有するコミュニティポータル。攻略・料金・筐体の遊び方もまとめています。",
  /** 末尾スラッシュなし */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://syunnjack.github.io/mari-car"
  ).replace(/\/$/, ""),
  locale: "ja_JP",
  author: "マリカーロケ図鑑 編集部",
  /**
   * GitHub Pages の basePath（next.config.ts と揃える）。
   * NEXT_PUBLIC_SITE_URL 側に既に /mari-car が含まれる場合は二重付与しない。
   */
  basePath: "",
  ugcEndpoint: process.env.NEXT_PUBLIC_UGC_ENDPOINT || "",
  ugcFallbackEmail: process.env.NEXT_PUBLIC_UGC_FALLBACK_EMAIL || "",
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
} as const;

/** 内部リンク用（basePath は Next.js の Link が自動付与するので付けない） */
export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${siteConfig.basePath}${normalized}`;
}

/**
 * OGP メタデータ。
 * Next.js は子ページの openGraph で親の値を置き換えるため、
 * siteName / locale を毎回明示するヘルパーを通す。
 */
export function openGraphFor(input: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}) {
  return {
    type: input.type ?? "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    title: input.title,
    description: input.description,
    url: input.path,
  } as const;
}

/** サイト全体の更新日（ビルド時に固定される） */
export const siteUpdatedAt = "2026-08-13";
