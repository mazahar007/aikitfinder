import "server-only";

import {
  getCategories,
  getGuides,
  getPrompts,
  getTools,
  getWorkflows,
} from "@/lib/content/repository";
import type {
  Platform as LivePlatform,
  PricingModel as LivePricing,
  SkillLevel as LiveLevel,
  VerificationStatus,
} from "@/lib/content/types";

import type { DirectoryData, Platform, PricingModel, SkillLevel, Verification } from "./types";

/**
 * Where the site package's components (the /directory home page) get their records.
 *
 * It reads the same content layer as every other Directory page (src/lib/content), so
 * the home page, tool pages, search and compare always show the same tools. Today that
 * layer returns the fictional sample records, each marked "Sample"; when it switches to
 * the database, this file needs no change.
 */

const LEVEL: Record<LiveLevel, SkillLevel> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

const PRICING: Record<LivePricing, PricingModel> = {
  free: "Free",
  freemium: "Freemium",
  paid: "Paid",
  "open-source": "Open source",
};

const PLATFORM: Record<LivePlatform, Platform> = {
  web: "Web",
  desktop: "Desktop",
  ios: "iOS",
  android: "Android",
  "browser-extension": "Browser extension",
  api: "API",
};

const VERIFICATION: Record<VerificationStatus, Verification> = {
  verified: "verified",
  "needs-review": "needs_check",
  unverified: "not_verified",
};

export async function getDirectoryData(): Promise<DirectoryData> {
  const [tools, categories, guides, workflows, prompts] = await Promise.all([
    getTools(),
    getCategories(),
    getGuides(),
    getWorkflows(),
    getPrompts(),
  ]);

  const mappedTools = tools.map((t) => ({
    slug: t.slug,
    name: t.name,
    tagline: t.shortDescription,
    categories: t.categorySlugs,
    level: LEVEL[t.skillLevel],
    pricing: t.pricingModel ? PRICING[t.pricingModel] : null,
    platforms: (t.platforms ?? []).map((p) => PLATFORM[p]),
    hasApi: Boolean(t.apiAvailable),
    freePlan: t.freePlan ?? null,
    freeTrial: t.freeTrial ?? null,
    bestFor: t.useCases[0] ?? t.shortDescription,
    useCases: t.useCases,
    verification: VERIFICATION[t.verification],
    updatedAt: t.updatedAt,
    website: t.officialUrl,
    featured: t.featured,
    isSample: t.isSample,
  }));

  return {
    tools: mappedTools,
    categories: categories.map((c) => ({ slug: c.slug, name: c.name, blurb: c.description })),
    guides: [
      ...guides.map((g) => ({
        slug: g.slug,
        kind: "guide" as const,
        title: g.title,
        summary: g.summary,
        level: LEVEL[g.skillLevel],
        minutes: g.estimatedMinutes,
        tools: g.toolSlugs,
        isSample: g.isSample,
        updatedAt: g.updatedAt,
      })),
      ...workflows.map((w) => ({
        slug: w.slug,
        kind: "workflow" as const,
        title: w.title,
        summary: w.summary,
        level: LEVEL[w.skillLevel],
        minutes: w.estimatedMinutes,
        tools: [...new Set(w.steps.flatMap((s) => (s.toolSlug ? [s.toolSlug] : [])))],
        steps: w.steps.map((s) => ({
          title: s.title,
          body: s.instructions,
          tool: s.toolSlug,
          input: s.input,
          output: s.output,
          automatable: s.mode === "automatable",
        })),
        isSample: w.isSample,
        updatedAt: w.updatedAt,
      })),
    ],
    prompts: prompts.map((p) => ({
      slug: p.slug,
      title: p.title,
      purpose: p.useCase,
      text: p.text,
      expect: p.expectedOutput,
      watch: p.caveats,
      tool: p.toolSlugs[0] ?? "",
      category: p.categorySlugs[0] ?? "",
      level: LEVEL[p.skillLevel],
      isSample: p.isSample,
    })),
    sampleOnly: tools.length > 0 && tools.every((t) => t.isSample),
  };
}
