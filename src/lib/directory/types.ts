// The site package's view model for the shared components (home page cards, tool marks).
// lib/directory/data.ts fills it from the live content layer (src/lib/content).

export type SkillLevel = "Beginner" | "Intermediate" | "Advanced";
export type PricingModel = "Free" | "Freemium" | "Paid" | "Open source";
export type Platform = "Web" | "Desktop" | "iOS" | "Android" | "API" | "Browser extension";
export type Verification = "verified" | "needs_check" | "not_verified";

export interface DirectoryCategory {
  slug: string;
  name: string;
  /** Short line under the name. */
  blurb: string;
}

export interface DirectoryTool {
  slug: string;
  name: string;
  tagline: string;
  /** First entry is the main category. */
  categories: string[];
  level: SkillLevel;
  /** null when no pricing model has been recorded yet. */
  pricing: PricingModel | null;
  platforms: Platform[];
  hasApi: boolean;
  freePlan: string | null;
  freeTrial: string | null;
  bestFor: string;
  useCases: string[];
  verification: Verification;
  /** ISO date the record was last checked or edited. */
  updatedAt: string;
  website: string;
  featured: boolean;
  /** Fictional record used while the directory is a prototype. Always shown with a "Sample" label. */
  isSample: boolean;
  /** Long-form profile for /tools/[slug]. Missing parts are simply not shown. */
  detail?: ToolDetail;
}

export interface ToolDetail {
  overview: string;
  audience: string[];
  youProvide: string[];
  youGet: string[];
  before: string[];
  quickStart: string[];
  tryPrompt?: { text: string; expect: string };
  features: string[];
  plans: { name: string; price: string; note: string }[];
  pricingCheckedAt: string;
  settings: { name: string; what: string; options: string[]; when: string; tradeoff?: string }[];
  prompts: { title: string; purpose: string; text: string; expect: string; watch?: string }[];
  limitations: string[];
  troubleshooting: { problem: string; causes: string[]; fixes: string[] }[];
  sources: { label: string; url: string; checkedAt: string }[];
  docsUrl?: string;
}

export interface GuideStep {
  title: string;
  body: string;
  prompt?: string;
  /** Workflow steps only. */
  tool?: string;
  input?: string;
  output?: string;
  automatable?: boolean;
}

export interface DirectoryGuide {
  slug: string;
  kind: "guide" | "workflow";
  title: string;
  summary: string;
  level: SkillLevel;
  minutes: number;
  tools: string[];
  isSample: boolean;
  needs?: string[];
  steps?: GuideStep[];
  result?: string;
  mistakes?: string[];
  updatedAt?: string;
}

export interface DirectoryPrompt {
  slug: string;
  title: string;
  /** What the prompt is for, in one line. */
  purpose: string;
  /** Parts in [square brackets] are the bits the reader replaces; they are highlighted. */
  text: string;
  expect: string;
  watch?: string;
  tool: string;
  category: string;
  level: SkillLevel;
  isSample: boolean;
}

export interface DirectoryData {
  tools: DirectoryTool[];
  categories: DirectoryCategory[];
  guides: DirectoryGuide[];
  prompts: DirectoryPrompt[];
  /** True while every record is fictional sample data. */
  sampleOnly: boolean;
}
