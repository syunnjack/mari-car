import fs from "node:fs";
import path from "node:path";
import type { InstallStatus, Report } from "@/data/types";
import { prefectureBySlug } from "@/data/prefectures";
import { gameBySlug } from "@/data/games";

const CSV_PATH = path.join(process.cwd(), "data", "reports.csv");

const HEADER = [
  "id",
  "prefecture",
  "city",
  "storeName",
  "chain",
  "gameSlug",
  "status",
  "cabinets",
  "price",
  "nickname",
  "comment",
  "visitedAt",
  "postedAt",
  "moderation",
] as const;

type Column = (typeof HEADER)[number];

/** ダブルクォート対応の最小限のCSVパーサ */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (inQuotes) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += char;
      }
      continue;
    }
    if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (char !== "\r") {
      field += char;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((cell) => cell.trim() !== ""));
}

function normalizeStatus(value: string): InstallStatus | null {
  const normalized = value.trim().toLowerCase();
  if (normalized === "installed" || value.includes("稼働")) return "installed";
  if (normalized === "removed" || value.includes("撤去")) return "removed";
  if (normalized === "unknown" || value.includes("不明")) return "unknown";
  return null;
}

function toNumber(value: string): number | undefined {
  if (!value.trim()) return undefined;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : undefined;
}

/**
 * data/reports.csv から承認済みの報告のみを読み込む。
 * モデレーション前（pending）や却下（rejected）は公開しない。
 */
function loadReports(): Report[] {
  if (!fs.existsSync(CSV_PATH)) return [];
  const rows = parseCsv(fs.readFileSync(CSV_PATH, "utf8"));
  if (rows.length <= 1) return [];

  const header = rows[0].map((h) => h.trim());
  const missing = HEADER.filter((column) => !header.includes(column));
  if (missing.length > 0) {
    throw new Error(`data/reports.csv に必須列がありません: ${missing.join(", ")}`);
  }

  return rows
    .slice(1)
    .map((cells) => {
      const get = (key: Column) => {
        const idx = header.indexOf(key);
        return idx >= 0 ? (cells[idx] ?? "").trim() : "";
      };
      return {
        id: get("id"),
        prefecture: get("prefecture"),
        city: get("city"),
        storeName: get("storeName"),
        chain: get("chain") || undefined,
        gameSlug: get("gameSlug"),
        status: normalizeStatus(get("status")),
        cabinets: toNumber(get("cabinets")),
        price: toNumber(get("price")),
        nickname: get("nickname") || "匿名",
        comment: get("comment"),
        visitedAt: get("visitedAt") || undefined,
        postedAt: get("postedAt"),
        moderation: get("moderation"),
      };
    })
    .filter(
      (r) =>
        r.id &&
        r.storeName &&
        r.status !== null &&
        // 参照先が実在することを保証する（存在しない都道府県・作品は捨てる）
        prefectureBySlug.has(r.prefecture) &&
        gameBySlug.has(r.gameSlug) &&
        // 承認済みのみ公開する
        (r.moderation === "approved" || r.moderation === "承認"),
    )
    .map<Report>((r) => ({
      id: r.id,
      prefecture: r.prefecture,
      city: r.city,
      storeName: r.storeName,
      chain: r.chain,
      gameSlug: r.gameSlug,
      status: r.status as InstallStatus,
      cabinets: r.cabinets,
      price: r.price,
      nickname: r.nickname,
      comment: r.comment,
      visitedAt: r.visitedAt,
      postedAt: r.postedAt,
    }))
    .sort((a, b) => (a.postedAt < b.postedAt ? 1 : -1));
}

export const reports: Report[] = loadReports();

export const reportsByPrefecture = reports.reduce<Record<string, Report[]>>(
  (acc, report) => {
    (acc[report.prefecture] ||= []).push(report);
    return acc;
  },
  {},
);

export const reportsByGame = reports.reduce<Record<string, Report[]>>((acc, report) => {
  (acc[report.gameSlug] ||= []).push(report);
  return acc;
}, {});

export const reportsByChain = reports.reduce<Record<string, Report[]>>((acc, report) => {
  if (!report.chain) return acc;
  (acc[report.chain] ||= []).push(report);
  return acc;
}, {});

export type PrefectureSummary = {
  /** 報告件数（全ステータス） */
  total: number;
  /** 稼働報告のある店舗数 */
  installed: number;
  /** 撤去報告のある店舗数 */
  removed: number;
  /** 最新の報告日 */
  latestPostedAt?: string;
};

/** 同じ店舗名の重複報告は最新1件に寄せて数える */
function uniqueStores(list: Report[]): Report[] {
  const seen = new Map<string, Report>();
  for (const report of list) {
    const key = `${report.city}|${report.storeName}|${report.gameSlug}`;
    const current = seen.get(key);
    if (!current || current.postedAt < report.postedAt) seen.set(key, report);
  }
  return [...seen.values()];
}

export function prefectureSummary(prefectureSlug: string): PrefectureSummary {
  const list = reportsByPrefecture[prefectureSlug] ?? [];
  const latest = uniqueStores(list);
  return {
    total: list.length,
    installed: latest.filter((r) => r.status === "installed").length,
    removed: latest.filter((r) => r.status === "removed").length,
    latestPostedAt: list[0]?.postedAt,
  };
}

/** 都道府県ごとの最新状況（重複店舗を排除したもの） */
export function latestReportsIn(prefectureSlug: string): Report[] {
  return uniqueStores(reportsByPrefecture[prefectureSlug] ?? []).sort((a, b) =>
    a.postedAt < b.postedAt ? 1 : -1,
  );
}

export const totalReportCount = reports.length;

export const coveredPrefectureCount = Object.keys(reportsByPrefecture).length;

export const installedStoreCount = uniqueStores(reports).filter(
  (r) => r.status === "installed",
).length;

/** 報告件数の多い順に都道府県を並べる（ランキング用） */
export function prefectureRanking(): { prefecture: string; summary: PrefectureSummary }[] {
  return Object.keys(reportsByPrefecture)
    .map((prefecture) => ({ prefecture, summary: prefectureSummary(prefecture) }))
    .sort((a, b) => {
      if (b.summary.installed !== a.summary.installed)
        return b.summary.installed - a.summary.installed;
      return b.summary.total - a.summary.total;
    });
}

/** 報告された1プレイ料金の中央値（報告が無ければ null） */
export function medianPrice(): number | null {
  const prices = reports.map((r) => r.price).filter((p): p is number => typeof p === "number");
  if (prices.length === 0) return null;
  const sorted = [...prices].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? Math.round((sorted[mid - 1] + sorted[mid]) / 2) : sorted[mid];
}

export const statusLabel: Record<InstallStatus, string> = {
  installed: "稼働中の報告あり",
  removed: "撤去済みの報告あり",
  unknown: "稼働状況が不明",
};
