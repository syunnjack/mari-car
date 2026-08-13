import type { MetadataRoute } from "next";
import { chains } from "@/data/chains";
import { characters } from "@/data/characters";
import { courseGuides } from "@/data/courses";
import { games } from "@/data/games";
import { items } from "@/data/items";
import { prefectures, regions } from "@/data/prefectures";
import { techniques } from "@/data/techniques";
import { prefectureSummary } from "@/lib/reports";
import { absoluteUrl, siteUpdatedAt } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(siteUpdatedAt);

  const staticPaths: {
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }[] = [
    { path: "/", priority: 1, changeFrequency: "daily" },
    { path: "/locations/", priority: 0.95, changeFrequency: "daily" },
    { path: "/reports/", priority: 0.8, changeFrequency: "daily" },
    { path: "/ranking/", priority: 0.7, changeFrequency: "daily" },
    { path: "/games/", priority: 0.9, changeFrequency: "monthly" },
    { path: "/courses/", priority: 0.8, changeFrequency: "monthly" },
    { path: "/techniques/", priority: 0.8, changeFrequency: "monthly" },
    { path: "/characters/", priority: 0.7, changeFrequency: "monthly" },
    { path: "/items/", priority: 0.7, changeFrequency: "monthly" },
    { path: "/chains/", priority: 0.7, changeFrequency: "monthly" },
    { path: "/guide/", priority: 0.85, changeFrequency: "monthly" },
    { path: "/glossary/", priority: 0.6, changeFrequency: "monthly" },
    { path: "/report/", priority: 0.7, changeFrequency: "monthly" },
    { path: "/data/", priority: 0.5, changeFrequency: "monthly" },
    { path: "/about/", priority: 0.4, changeFrequency: "yearly" },
    { path: "/guidelines/", priority: 0.4, changeFrequency: "yearly" },
    { path: "/privacy/", priority: 0.3, changeFrequency: "yearly" },
  ];

  return [
    ...staticPaths.map((entry) => ({
      url: absoluteUrl(entry.path),
      lastModified,
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
    })),
    ...prefectures.map((prefecture) => {
      const summary = prefectureSummary(prefecture.slug);
      return {
        url: absoluteUrl(`/locations/${prefecture.slug}/`),
        lastModified: summary.latestPostedAt ? new Date(summary.latestPostedAt) : lastModified,
        changeFrequency: "weekly" as const,
        // 報告が集まっている都道府県のほうが内容が厚いので優先度を上げる
        priority: summary.total > 0 ? 0.85 : 0.7,
      };
    }),
    ...regions.map((region) => ({
      url: absoluteUrl(`/locations/regions/${region.slug}/`),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
    ...games.map((game) => ({
      url: absoluteUrl(`/games/${game.slug}/`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...courseGuides.map((course) => ({
      url: absoluteUrl(`/courses/${course.slug}/`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...techniques.map((technique) => ({
      url: absoluteUrl(`/techniques/${technique.slug}/`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...characters.map((character) => ({
      url: absoluteUrl(`/characters/${character.slug}/`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...items.map((item) => ({
      url: absoluteUrl(`/items/${item.slug}/`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...chains.map((chain) => ({
      url: absoluteUrl(`/chains/${chain.slug}/`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
