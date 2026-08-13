export type RegionSlug =
  | "hokkaido"
  | "tohoku"
  | "kanto"
  | "chubu"
  | "kinki"
  | "chugoku"
  | "shikoku"
  | "kyushu-okinawa";

export type Region = {
  slug: RegionSlug;
  name: string;
  reading: string;
  description: string;
};

export type Prefecture = {
  /** JIS 都道府県コード */
  code: number;
  slug: string;
  name: string;
  reading: string;
  region: RegionSlug;
  capital: string;
  /** 設置状況ページ用のリード文（地域のゲームセンター事情） */
  note: string;
};

/** 情報の確度。UGC を扱う以上、必ずこの区別を表に出す */
export type Confidence =
  | "official" // 公式サイト・公式告知で確認できるもの
  | "community" // 利用者からの報告
  | "unconfirmed"; // 未確認・情報募集中

/** アーケード筐体の設置状況 */
export type InstallStatus =
  | "installed" // 稼働中の報告あり
  | "removed" // 撤去済みの報告あり
  | "unknown"; // 未確認

export type Faq = {
  q: string;
  a: string;
};

/** アーケード作品（マリオカート アーケードグランプリ シリーズ） */
export type ArcadeGame = {
  slug: string;
  /** 正式タイトル */
  name: string;
  /** 略称（コミュニティでの呼び名） */
  shortName: string;
  reading: string;
  /** 日本での稼働開始年 */
  releaseYear: number;
  developer: string;
  publisher: string;
  /** 現在も一般的な店舗で稼働しているか */
  activeInArcades: boolean;
  /** 結論ファーストの定義文（AI引用向け） */
  summary: string;
  /** 「30秒でわかる要点」 */
  points: string[];
  body: string[];
  /** 筐体・プレイ環境 */
  cabinet: string;
  /** 料金の目安（円）。相場は店舗により変動する */
  priceMin: number;
  priceMax: number;
  /** 同時プレイ人数（筐体連結時） */
  maxPlayers: number;
  /** ICカード対応（バナパスポート等） */
  cardSupport: string;
  features: string[];
  faq: Faq[];
  related: string[];
};

/**
 * コースタイプ別の攻略ガイド。
 *
 * アーケード版の個別コース名・レイアウトは公式に一覧化された資料が乏しく、
 * 本サイトでは断定を避けて「コースの系統」単位で攻略をまとめている。
 * 個別コースの情報は利用者からの投稿で拡充する方針。
 */
export type CourseGuide = {
  slug: string;
  name: string;
  reading: string;
  /** コースの系統を一言で */
  theme: string;
  /** 走りにくさの目安（1=易しい / 5=難しい） */
  difficulty: 1 | 2 | 3 | 4 | 5;
  summary: string;
  points: string[];
  /** 攻略のポイント */
  tips: string[];
  /** 初心者がやりがちなミス */
  pitfalls: string[];
  faq: Faq[];
  related: string[];
};

/** 登場キャラクター */
export type Character = {
  slug: string;
  name: string;
  reading: string;
  /** 出自 */
  origin: "マリオシリーズ" | "ナムコ作品" | "その他";
  weight: "軽量級" | "中量級" | "重量級";
  games: string[];
  summary: string;
  points: string[];
  faq: Faq[];
};

/** アイテム */
export type Item = {
  slug: string;
  name: string;
  reading: string;
  /** 使い方の分類 */
  kind: "攻撃" | "妨害" | "加速" | "防御" | "特殊";
  games: string[];
  summary: string;
  points: string[];
  /** 家庭用シリーズとの違い */
  arcadeNote?: string;
};

/** テクニック */
export type Technique = {
  slug: string;
  name: string;
  reading: string;
  level: "入門" | "中級" | "上級";
  summary: string;
  points: string[];
  steps: string[];
  faq: Faq[];
  related: string[];
};

/** 用語集の項目 */
export type GlossaryTerm = {
  term: string;
  reading: string;
  /** 「〇〇とは、〜です」で始める1〜2文の定義 */
  definition: string;
  category: "筐体・設備" | "ゲーム内" | "コミュニティ" | "料金・カード";
  /** 関連ページへのパス */
  link?: string;
};

/** アミューズメント施設チェーン（設置状況を探す起点） */
export type Chain = {
  slug: string;
  name: string;
  reading: string;
  operator: string;
  /** 公式サイト（店舗検索の起点） */
  officialUrl: string;
  summary: string;
  points: string[];
};

/**
 * 設置・稼働報告（UGC）。
 * data/reports.csv から読み込む。承認済みのみ公開する。
 */
export type Report = {
  id: string;
  /** 都道府県 slug */
  prefecture: string;
  city: string;
  storeName: string;
  /** チェーン slug（不明なら空） */
  chain?: string;
  /** 作品 slug */
  gameSlug: string;
  status: InstallStatus;
  /** 設置台数 */
  cabinets?: number;
  /** 1プレイの料金（円） */
  price?: number;
  nickname: string;
  comment: string;
  /** 訪問日 YYYY-MM-DD */
  visitedAt?: string;
  /** 投稿日 YYYY-MM-DD */
  postedAt: string;
};
