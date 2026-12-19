import { Suspense } from "react";
import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import { ExternalLinkIcon, InfoIcon } from "lucide-react";

import { CopyButton } from "@/components/content/copy-button";
import { EmptyState } from "@/components/content/empty-state";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getSkills } from "@/lib/content/repository";
import {
  MARKETPLACE_ADD_COMMAND,
  SKILLS_SOURCE,
  skillCategoryLabel,
  skillPluginNote,
  type Skill,
  type SkillCategory,
  type SkillPlugin,
} from "@/lib/content/skills";
import { reveal } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Claude Skills Hub",
  description:
    "Anthropic's official Claude skills in one place: what each one does, when Claude uses it and how to install it.",
  alternates: { canonical: "/skills" },
};

const selectClass =
  "h-11 w-full rounded-md border border-input bg-card px-3 text-base text-foreground focus-visible:border-primary sm:text-sm";

const categories = Object.keys(skillCategoryLabel) as SkillCategory[];
const plugins = Object.keys(skillPluginNote) as SkillPlugin[];

function matches(skill: Skill, q: string) {
  if (!q) return true;
  const text = [skill.name, skill.slug, skill.summary, ...skill.useWhen, skill.plugin]
    .join(" ")
    .toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => text.includes(term));
}

function SkillCard({ skill }: { skill: Skill }) {
  return (
    <article className="relative flex h-full flex-col rounded-lg border bg-card p-5 transition-colors hover:border-primary">
      <p className="text-xs font-medium text-muted-foreground">
        {skillCategoryLabel[skill.category]}
      </p>
      <h3 className="mt-1 text-lg font-semibold text-heading">
        <Link href={`/skills/${skill.slug}`} className="after:absolute after:inset-0">
          {skill.name}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-sm text-muted-foreground">{skill.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Badge variant="info" className="font-mono">
          {skill.plugin}
        </Badge>
        <Badge variant="neutral">{skill.license ?? "Licence not stated"}</Badge>
      </div>
    </article>
  );
}

async function SkillsDirectory({
  searchParams,
}: {
  searchParams: PageProps<"/skills">["searchParams"];
}) {
  const [params, skills] = await Promise.all([searchParams, getSkills()]);
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
  const q = one(params.q).trim().slice(0, 100);
  const category = categories.find((c) => c === one(params.category));
  const plugin = plugins.find((p) => p === one(params.plugin));
  const found = skills.filter(
    (s) =>
      matches(s, q) && (!category || s.category === category) && (!plugin || s.plugin === plugin),
  );
  const filtered = Boolean(q || category || plugin);

  return (
    <>
      <Form
        action="/skills"
        role="search"
        aria-label="Search skills"
        className="mt-8 rounded-lg border bg-card p-4"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto]">
          <div className="sm:col-span-2 lg:col-span-1">
            <label htmlFor="skills-q" className="mb-1 block text-sm font-medium text-heading">
              Search skills
            </label>
            <input
              id="skills-q"
              name="q"
              type="search"
              defaultValue={q}
              placeholder="PDF, slides, MCP, design…"
              className="h-11 w-full rounded-md border border-input bg-card px-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-primary sm:text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="skills-category"
              className="mb-1 block text-sm font-medium text-heading"
            >
              Category
            </label>
            <select
              id="skills-category"
              name="category"
              defaultValue={category ?? ""}
              className={selectClass}
            >
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {skillCategoryLabel[c]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="skills-plugin" className="mb-1 block text-sm font-medium text-heading">
              Plugin
            </label>
            <select
              id="skills-plugin"
              name="plugin"
              defaultValue={plugin ?? ""}
              className={selectClass}
            >
              <option value="">All plugins</option>
              {plugins.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-end gap-2">
            <Button type="submit" className="flex-1">
              Apply
            </Button>
            {filtered ? (
              <Button asChild variant="ghost">
                <Link href="/skills">Clear</Link>
              </Button>
            ) : null}
          </div>
        </div>
      </Form>

      <h2 className="mt-6 text-sm text-muted-foreground" aria-live="polite">
        <span className="font-semibold text-foreground">{found.length}</span>{" "}
        {found.length === 1 ? "skill" : "skills"}
      </h2>

      {found.length ? (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {found.map((skill, i) => (
            <li key={skill.slug} {...reveal(i)}>
              <SkillCard skill={skill} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4">
          <EmptyState title="No skills match">
            <p>Try another word or clear a filter.</p>
            <Button asChild variant="secondary" size="sm" className="mt-4">
              <Link href="/skills">Show all skills</Link>
            </Button>
          </EmptyState>
        </div>
      )}
    </>
  );
}

function SkillsSkeleton() {
  return (
    <div className="mt-8" aria-hidden="true">
      <div className="h-24 animate-pulse rounded-lg bg-surface-subtle" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="h-44 animate-pulse rounded-lg bg-surface-subtle" />
        ))}
      </div>
    </div>
  );
}

export default function SkillsPage({ searchParams }: PageProps<"/skills">) {
  return (
    <Container className="py-8 sm:py-12">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Claude Skills Hub" }]} />
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-heading sm:text-h1">
        Claude Skills Hub
      </h1>
      <p className="mt-2 max-w-2xl text-lead text-muted-foreground">
        Skills are folders of instructions and scripts that Claude loads when a task calls for them.
        Here are Anthropic&apos;s official ones: what each does, when Claude uses it and how to
        install it.
      </p>

      <section aria-labelledby="install-heading" className="mt-8 grid gap-4 lg:grid-cols-3">
        <div className="rounded-lg border bg-card p-5 lg:col-span-2">
          <h2 id="install-heading" className="font-semibold text-heading">
            Install in Claude Code
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Add the official marketplace once, then install a plugin. Each skill page shows which
            plugin it is in.
          </p>
          <div className="mt-3 flex flex-col items-start gap-2 rounded-md bg-surface-subtle px-3 py-2 sm:flex-row sm:items-center sm:gap-3">
            <code className="max-w-full min-w-0 flex-1 font-mono text-sm [overflow-wrap:anywhere]">
              {MARKETPLACE_ADD_COMMAND}
            </code>
            <CopyButton text={MARKETPLACE_ADD_COMMAND} label="Copy command" />
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            In Claude.ai and the Claude API, see Anthropic&apos;s guides:{" "}
            <a
              href="https://support.claude.com/en/articles/12512180-using-skills-in-claude"
              className="font-medium text-primary hover:underline"
            >
              Using skills in Claude
            </a>{" "}
            and the{" "}
            <a
              href="https://docs.claude.com/en/api/skills-guide"
              className="font-medium text-primary hover:underline"
            >
              Skills API guide
            </a>
            .
          </p>
        </div>
        <div className="rounded-lg border bg-card p-5">
          <h2 className="font-semibold text-heading">Make your own</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            A skill is a folder with a SKILL.md file: a name, a description of when to use it and
            the instructions. The{" "}
            <Link href="/skills/skill-creator" className="font-medium text-primary hover:underline">
              Skill creator
            </Link>{" "}
            skill helps you write and test one.
          </p>
        </div>
      </section>

      <p className="mt-4 flex items-start gap-2 rounded-md border bg-card px-4 py-3 text-sm text-muted-foreground">
        <InfoIcon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
        <span>
          Listed from{" "}
          <a href={SKILLS_SOURCE.url} className="font-medium text-primary hover:underline">
            {SKILLS_SOURCE.repo}
            <ExternalLinkIcon className="ml-0.5 inline size-3.5" aria-hidden="true" />
          </a>{" "}
          (checked {SKILLS_SOURCE.checkedAt}). Summaries are ours; each skill&apos;s SKILL.md is the
          authority. Anthropic says these skills are for demonstration and education, so test them
          before you rely on them. AIKitFinder is independent of Anthropic.
        </span>
      </p>

      <Suspense fallback={<SkillsSkeleton />}>
        <SkillsDirectory searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}
