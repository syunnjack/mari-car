import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

/**
 * 検索エンジンに加えて、生成AI・検索AIのクローラーを明示的に許可する（AIO / LLMO）。
 * 本サイトは出典明記を条件に引用を歓迎する方針のため、AI系クローラーもブロックしない。
 */
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "CCBot",
  "Amazonbot",
  "Meta-ExternalAgent",
  "Bytespider",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // /search/ はクエリ次第で無限に増えるため、クロール対象から外す
      { userAgent: "*", allow: "/", disallow: "/search/" },
      ...aiCrawlers.map((userAgent) => ({ userAgent, allow: "/", disallow: "/search/" })),
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: absoluteUrl("/"),
  };
}
