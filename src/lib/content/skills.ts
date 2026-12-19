/**
 * Claude Skills Hub data: Anthropic's official skills.
 *
 * Source: https://github.com/anthropics/skills (commit c82f95b, checked 19 Dec 2026).
 * Names, plugin groups, licences and folder contents come from that repository.
 * Summaries are written for AIKitFinder in our own words; the skill's own SKILL.md is
 * the authority. Re-check the repository before changing an entry.
 */

export type SkillCategory = "documents" | "design" | "development" | "writing" | "learning";

export type SkillPlugin =
  "document-skills" | "example-skills" | "claude-api" | "academy-guide" | "discernment-nudge";

export type Skill = {
  /** The folder and frontmatter name, e.g. "pdf". Also the URL slug. */
  slug: string;
  /** Readable name for headings. */
  name: string;
  category: SkillCategory;
  /** One sentence: what it helps Claude do. */
  summary: string;
  /** When Claude reaches for it, in plain words. */
  useWhen: string[];
  /** What the skill folder contains besides SKILL.md. */
  includes: string[];
  plugin: SkillPlugin;
  /** Licence as stated in the skill's folder; null when the folder has no licence file. */
  license: string | null;
};

export const SKILLS_SOURCE = {
  repo: "anthropics/skills",
  url: "https://github.com/anthropics/skills",
  commit: "c82f95b",
  checkedAt: "2026-12-19",
  marketplace: "anthropic-agent-skills",
} as const;

export const skillCategoryLabel: Record<SkillCategory, string> = {
  documents: "Documents and files",
  design: "Design and visuals",
  development: "Development",
  writing: "Writing and communication",
  learning: "Learning and judgement",
};

export const skillPluginNote: Record<SkillPlugin, string> = {
  "document-skills": "Word, Excel, PowerPoint and PDF in one plugin",
  "example-skills": "Twelve example skills for design, writing and development",
  "claude-api": "Claude API and SDK reference",
  "academy-guide": "Points to Claude Academy courses",
  "discernment-nudge": "Follow-up questions that help you check an answer",
};

const APACHE = "Apache 2.0";

export const skills: Skill[] = [
  // Documents and files -------------------------------------------------------
  {
    slug: "docx",
    name: "Word documents (docx)",
    category: "documents",
    summary: "Create, read and edit Word documents and templates with real formatting.",
    useWhen: [
      "You ask for a Word file or a .docx/.dotx template",
      "A document needs headings, a table of contents, page numbers or a letterhead",
      "You want text pulled out of, or reorganised inside, a Word file",
    ],
    includes: ["Scripts"],
    plugin: "document-skills",
    license: APACHE,
  },
  {
    slug: "xlsx",
    name: "Spreadsheets (xlsx)",
    category: "documents",
    summary: "Open, clean, build and fix spreadsheets, including formulas and charts.",
    useWhen: [
      "A spreadsheet (.xlsx, .xlsm, .csv, .tsv) is what you give or want back",
      "Messy tables need cleaning or restructuring",
      "You need formulas, formatting or a chart in a workbook",
    ],
    includes: ["Scripts"],
    plugin: "document-skills",
    license: APACHE,
  },
  {
    slug: "pptx",
    name: "Presentations (pptx)",
    category: "documents",
    summary: "Make, read and edit PowerPoint decks and templates.",
    useWhen: [
      "You want a slide deck as a .pptx file",
      "Text or notes need to be pulled out of an existing deck",
      "Slides need editing, combining or splitting",
    ],
    includes: ["Scripts"],
    plugin: "document-skills",
    license: APACHE,
  },
  {
    slug: "pdf",
    name: "PDF files",
    category: "documents",
    summary: "Read, merge, split, fill in and create PDFs, including OCR of scans.",
    useWhen: [
      "You need text or tables pulled out of a PDF",
      "PDFs need merging, splitting, rotating or a watermark",
      "A PDF form needs filling in, or a scanned PDF needs to become searchable",
    ],
    includes: ["Scripts", "Forms reference", "Technical reference"],
    plugin: "document-skills",
    license: APACHE,
  },

  // Writing and communication -------------------------------------------------
  {
    slug: "doc-coauthoring",
    name: "Document co-authoring",
    category: "writing",
    summary: "A step-by-step way to write specs, proposals and decision docs with Claude.",
    useWhen: [
      "You are writing documentation, a proposal or a technical spec",
      "You want to hand over context first, then refine the draft in rounds",
      "You want to check that the finished doc works for its readers",
    ],
    includes: [],
    plugin: "example-skills",
    license: null,
  },
  {
    slug: "internal-comms",
    name: "Internal communications",
    category: "writing",
    summary: "Write status reports, leadership updates, newsletters and incident reports.",
    useWhen: [
      "You need a status report, project update or company newsletter",
      "You are writing an FAQ or incident report for your team",
      "You want updates to follow one consistent format",
    ],
    includes: ["Examples"],
    plugin: "example-skills",
    license: APACHE,
  },

  // Design and visuals ---------------------------------------------------------
  {
    slug: "frontend-design",
    name: "Frontend design",
    category: "design",
    summary: "Guidance for distinctive, deliberate visual design when building or reshaping a UI.",
    useWhen: [
      "You are building a new interface or reworking an existing one",
      "You want help choosing an aesthetic direction and typography",
      "You want a result that does not look like a default template",
    ],
    includes: [],
    plugin: "example-skills",
    license: APACHE,
  },
  {
    slug: "canvas-design",
    name: "Canvas design",
    category: "design",
    summary: "Create posters and other static visual pieces as PNG or PDF.",
    useWhen: [
      "You ask for a poster, artwork or another static design",
      "You want the design to follow a stated design idea",
      "You need the result as a .png or .pdf file",
    ],
    includes: ["Fonts"],
    plugin: "example-skills",
    license: APACHE,
  },
  {
    slug: "algorithmic-art",
    name: "Algorithmic art",
    category: "design",
    summary: "Generative art in p5.js with seeded randomness and adjustable parameters.",
    useWhen: [
      "You want art made with code, such as flow fields or particle systems",
      "You want to explore variations by changing parameters",
      "You want original work rather than a copy of an artist's style",
    ],
    includes: ["Templates"],
    plugin: "example-skills",
    license: APACHE,
  },
  {
    slug: "theme-factory",
    name: "Theme factory",
    category: "design",
    summary: "Apply one of ten ready-made colour and font themes, or make a new one.",
    useWhen: [
      "Slides, documents, reports or a landing page need a consistent look",
      "You want to pick from preset themes",
      "You want a new theme made on the spot",
    ],
    includes: ["Themes", "Theme showcase (PDF)"],
    plugin: "example-skills",
    license: APACHE,
  },
  {
    slug: "brand-guidelines",
    name: "Brand guidelines",
    category: "design",
    summary: "An example of a brand skill: applies Anthropic's colours and type to your work.",
    useWhen: [
      "Something should follow a company's brand colours and typography",
      "You want a pattern for writing a brand skill for your own company",
    ],
    includes: [],
    plugin: "example-skills",
    license: APACHE,
  },
  {
    slug: "slack-gif-creator",
    name: "Slack GIF creator",
    category: "design",
    summary: "Make small animated GIFs that meet Slack's size limits.",
    useWhen: [
      "You ask for a GIF of something for Slack",
      "A GIF needs checking against size and frame limits",
    ],
    includes: ["Python helpers", "Requirements file"],
    plugin: "example-skills",
    license: APACHE,
  },

  // Development ----------------------------------------------------------------
  {
    slug: "claude-api",
    name: "Claude API",
    category: "development",
    summary: "Reference for building with the Claude API and SDKs in many languages.",
    useWhen: [
      "Your code calls Claude or the Anthropic SDK",
      "You are choosing a model or checking limits, caching or pricing",
      "You are building an agent, tool use or an MCP integration",
    ],
    includes: [
      "Python",
      "TypeScript",
      "Java",
      "Go",
      "Ruby",
      "PHP",
      "C#",
      "curl examples",
      "Shared notes",
    ],
    plugin: "claude-api",
    license: APACHE,
  },
  {
    slug: "mcp-builder",
    name: "MCP server builder",
    category: "development",
    summary: "Build good MCP servers that connect Claude to outside services.",
    useWhen: [
      "You are writing an MCP server in Python (FastMCP) or TypeScript",
      "You want to connect an external API to Claude through tools",
    ],
    includes: ["Reference docs", "Scripts"],
    plugin: "example-skills",
    license: APACHE,
  },
  {
    slug: "web-artifacts-builder",
    name: "Web artifacts builder",
    category: "development",
    summary: "Build larger claude.ai HTML artifacts with React, Tailwind CSS and shadcn/ui.",
    useWhen: [
      "An artifact needs several components, state or routing",
      "A single simple HTML file is not enough",
    ],
    includes: ["Scripts"],
    plugin: "example-skills",
    license: APACHE,
  },
  {
    slug: "webapp-testing",
    name: "Web app testing",
    category: "development",
    summary: "Test local web apps with Playwright: click through, screenshot and read logs.",
    useWhen: [
      "You want to check how a local web app behaves",
      "You need screenshots or browser console logs while debugging",
    ],
    includes: ["Examples", "Scripts"],
    plugin: "example-skills",
    license: APACHE,
  },
  {
    slug: "skill-creator",
    name: "Skill creator",
    category: "development",
    summary: "Create and improve your own skills, and measure how well they work.",
    useWhen: [
      "You want to write a new skill or change an existing one",
      "You want to run evaluations or benchmark a skill",
      "You want a skill's description to trigger more reliably",
    ],
    includes: ["Agents", "Assets", "Eval viewer", "References", "Scripts"],
    plugin: "example-skills",
    license: APACHE,
  },

  // Learning and judgement -----------------------------------------------------
  {
    slug: "academy-guide",
    name: "Academy guide",
    category: "learning",
    summary: "Suggests matching Claude Academy courses when you ask how to use Claude.",
    useWhen: [
      "You ask how to do something in Claude or a Claude product",
      "You are rolling Claude out to a team or class",
      "You want training or onboarding material",
    ],
    includes: [],
    plugin: "academy-guide",
    license: APACHE,
  },
  {
    slug: "discernment-nudge",
    name: "Discernment nudge",
    category: "learning",
    summary: "Adds two or three follow-up questions that help you check an answer you may act on.",
    useWhen: [
      "Claude gives advice, a plan, an estimate or a draft you will rely on",
      "You want prompts to check facts, assumptions and missing context",
    ],
    includes: [],
    plugin: "discernment-nudge",
    license: APACHE,
  },
];

export const skillSourceUrl = (slug: string) => `${SKILLS_SOURCE.url}/tree/main/skills/${slug}`;

export const pluginInstallCommand = (plugin: SkillPlugin) =>
  `/plugin install ${plugin}@${SKILLS_SOURCE.marketplace}`;

export const MARKETPLACE_ADD_COMMAND = `/plugin marketplace add ${SKILLS_SOURCE.repo}`;
