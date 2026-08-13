#!/usr/bin/env node
/**
 * 設置・稼働報告（UGC）の同期スクリプト。
 *
 * 投稿フォーム → Google Apps Script → スプレッドシート に溜まった報告のうち、
 * 運営が moderation=approved にしたものだけを data/reports.csv に取り込む。
 *
 * 使い方:
 *   REPORTS_SHEET_CSV_URL=... npm run reports:sync
 *   REPORTS_SHEET_ID=... REPORTS_SHEET_GID=0 npm run reports:sync
 *
 * 環境変数が未設定の場合は「何もせず正常終了」する。
 * CI で secrets が未設定でもワークフローを壊さないための仕様。
 */
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "reports.csv");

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
];

/** 本文に含まれていたら掲載しない語（宣伝・攻撃的な投稿を弾く） */
const NG_WORDS = [
  "http://",
  "https://",
  "www.",
  "死ね",
  "殺す",
  "バカ",
  "アホ",
  "ブス",
  "副業",
  "稼げる",
  "儲かる",
  "出会い",
  "LINE@",
];

/** 個人情報らしき文字列はマスクする */
function maskPersonalInfo(text) {
  return text
    .replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, "[メールアドレス]")
    .replace(/0\d{1,4}-?\d{1,4}-?\d{3,4}/g, "[電話番号]")
    .replace(/〒?\d{3}-\d{4}/g, "[郵便番号]");
}

function parseCsv(text) {
  const rows = [];
  let row = [];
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

function toCsvValue(value) {
  const text = String(value ?? "");
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function resolveSourceUrl() {
  const direct = process.env.REPORTS_SHEET_CSV_URL?.trim();
  if (direct) return direct;

  const sheetId = process.env.REPORTS_SHEET_ID?.trim();
  if (!sheetId) return "";
  const gid = process.env.REPORTS_SHEET_GID?.trim() || "0";
  return `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&gid=${gid}`;
}

function normalizeStatus(value) {
  const v = String(value ?? "").trim().toLowerCase();
  if (v === "installed" || value?.includes?.("稼働")) return "installed";
  if (v === "removed" || value?.includes?.("撤去")) return "removed";
  if (v === "unknown" || value?.includes?.("不明")) return "unknown";
  return "";
}

function clampNumber(value, min, max) {
  const n = Number(String(value ?? "").trim());
  if (!Number.isFinite(n)) return "";
  if (n < min || n > max) return "";
  return String(Math.round(n));
}

async function main() {
  const sourceUrl = resolveSourceUrl();
  if (!sourceUrl) {
    console.log(
      "REPORTS_SHEET_CSV_URL / REPORTS_SHEET_ID が未設定のため、同期をスキップしました。",
    );
    return;
  }

  console.log(`報告シートを取得します: ${sourceUrl.slice(0, 60)}…`);
  const response = await fetch(sourceUrl, { redirect: "follow" });
  if (!response.ok) {
    throw new Error(`シートの取得に失敗しました (HTTP ${response.status})`);
  }

  const rows = parseCsv(await response.text());
  if (rows.length <= 1) {
    console.log("報告が0件でした。data/reports.csv は変更しません。");
    return;
  }

  const header = rows[0].map((h) => h.trim());
  const indexOf = (key) => header.indexOf(key);
  const missing = HEADER.filter((column) => indexOf(column) < 0);
  if (missing.length > 0) {
    throw new Error(`シートに必須列がありません: ${missing.join(", ")}`);
  }

  const seenIds = new Set();
  const accepted = [];
  let rejected = 0;

  for (const cells of rows.slice(1)) {
    const get = (key) => (cells[indexOf(key)] ?? "").trim();

    const moderation = get("moderation");
    if (moderation !== "approved" && moderation !== "承認") {
      rejected += 1;
      continue;
    }

    const id = get("id");
    const storeName = get("storeName");
    const status = normalizeStatus(get("status"));
    if (!id || !storeName || !status || seenIds.has(id)) {
      rejected += 1;
      continue;
    }

    const comment = maskPersonalInfo(get("comment"));
    if (NG_WORDS.some((word) => comment.includes(word) || storeName.includes(word))) {
      rejected += 1;
      continue;
    }

    seenIds.add(id);
    accepted.push({
      id,
      prefecture: get("prefecture"),
      city: get("city"),
      storeName,
      chain: get("chain"),
      gameSlug: get("gameSlug"),
      status,
      cabinets: clampNumber(get("cabinets"), 0, 16),
      price: clampNumber(get("price"), 0, 2000),
      nickname: get("nickname") || "匿名",
      comment,
      visitedAt: get("visitedAt"),
      postedAt: get("postedAt"),
      moderation: "approved",
    });
  }

  accepted.sort((a, b) => (a.postedAt < b.postedAt ? 1 : -1));

  const csv = [
    HEADER.join(","),
    ...accepted.map((row) => HEADER.map((key) => toCsvValue(row[key])).join(",")),
  ].join("\n");

  fs.writeFileSync(OUT_PATH, `${csv}\n`, "utf8");
  console.log(`data/reports.csv を更新しました（掲載 ${accepted.length}件 / 除外 ${rejected}件）`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
