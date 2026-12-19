import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckIcon, ExternalLinkIcon, FlagIcon } from "lucide-react";

import { CopyButton } from "@/components/content/copy-button";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { getSkill, getSkills } from "@/lib/content/repository";
import {
  MARKETPLACE_ADD_COMMAND,
  SKILLS_SOURCE,
  pluginInstallCommand,
  skillCategoryLabel,
  skillPluginNote,
  skillSourceUrl,
} from "@/lib/content/skills";

export async function generateStaticParams() {
  const skills = await getSkills();
  return skills.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/skills/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const skill = await getSkill(slug);
  if (!skill) return {};
  return {
    title: `${skill.name} – Claude skill`,
    description: skill.summary,
    alternates: { canonical: `/skills/${skill.slug}` },
  };
}

function Command({ step, text }: { step: string; text: string }) {
  return (
    <li>
      <p className="text-sm font-medium text-heading">{step}</p>
      <div className="mt-1 flex flex-col items-start gap-2 rounded-md bg-surface-subtle px-3 py-2 sm:flex-row sm:items-center sm:gap-3">
        <code className="max-w-full min-w-0 flex-1 font-mono text-sm [overflow-wrap:anywhere]">
          {text}
        </code>
        <CopyButton text={text} label="Copy command" />
      </div>
    </li>
  );
}

export default async function SkillPage({ params }: PageProps<"/skills/[slug]">) {
  const { slug } = await params;
  const skill = await getSkill(slug);
  if (!skill) notFound();
  const skills = await getSkills();
  const samePlugin = skills.filter((s) => s.plugin === skill.plugin && s.slug !== skill.slug);
  const related = skills
    .filter((s) => s.category === skill.category && s.slug !== skill.slug)
    .slice(0, 4);
  const sourceUrl = skillSourceUrl(skill.slug);
  const report = `/contact?topic=outdated&about=${encodeURIComponent(`Skill: ${skill.name}`)}`;

  return (
    <Container className="py-8 sm:py-12">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Claude Skills Hub", href: "/skills" },
          { label: skill.name },
        ]}
      />
      <div className="mt-3 grid gap-10 lg:grid-cols-[1fr_20rem]">
        <div className="min-w-0">
          <p className="text-sm font-medium text-muted-foreground">
            <Link
              href={`/skills?category=${skill.category}`}
              className="inline-flex min-h-11 items-center hover:text-foreground lg:min-h-0"
            >
              {skillCategoryLabel[skill.category]}
            </Link>
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-heading sm:text-h1">
            {skill.name}
          </h1>
          <p className="mt-2 max-w-2xl text-lead text-muted-foreground">{skill.summary}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge variant="info" className="font-mono">
              {skill.slug}
            </Badge>
            <Badge variant="neutral">Official · Anthropic</Badge>
            <Badge variant="neutral">{skill.license ?? "Licence not stated in folder"}</Badge>
          </div>

          <section aria-labelledby="when-heading" className="mt-10">
            <h2 id="when-heading" className="text-xl font-semibold text-heading">
              When Claude uses it
            </h2>
            <ul className="mt-3 space-y-2">
              {skill.useWhen.map((line) => (
                <li key={line} className="flex gap-2 text-muted-foreground">
                  <CheckIcon className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted-foreground">
              Once installed you don&apos;t call it by name: Claude loads it when your request
              matches. You can also mention it, for example &ldquo;use the {skill.slug} skill
              to…&rdquo;.
            </p>
          </section>

          <section aria-labelledby="install-heading" className="mt-10">
            <h2 id="install-heading" className="text-xl font-semibold text-heading">
              Install in Claude Code
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              This skill is in the <span className="font-mono">{skill.plugin}</span> plugin:{" "}
              {skillPluginNote[skill.plugin]}. Installing the plugin installs every skill in it.
            </p>
            <ol className="mt-4 space-y-4">
              <Command
                step="1. Add the official marketplace (once)"
                text={MARKETPLACE_ADD_COMMAND}
              />
              <Command step="2. Install the plugin" text={pluginInstallCommand(skill.plugin)} />
            </ol>
            <p className="mt-4 text-sm text-muted-foreground">
              Claude.ai and the Claude API:{" "}
              <a
                href="https://support.claude.com/en/articles/12512180-using-skills-in-claude"
                className="font-medium text-primary hover:underline"
              >
                Using skills in Claude
              </a>{" "}
              ·{" "}
              <a
                href="https://docs.claude.com/en/api/skills-guide"
                className="font-medium text-primary hover:underline"
              >
                Skills API guide
              </a>
            </p>
          </section>

          {samePlugin.length ? (
            <section aria-labelledby="plugin-heading" className="mt-10">
              <h2 id="plugin-heading" className="text-xl font-semibold text-heading">
                Also installed with this plugin
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {samePlugin.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/skills/${s.slug}`}
                      className="inline-flex min-h-11 items-center rounded-full border bg-card px-4 text-sm hover:border-primary"
                    >
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        <aside className="space-y-6">
          <section aria-labelledby="folder-heading" className="rounded-lg border bg-card p-5">
            <h2 id="folder-heading" className="font-semibold text-heading">
              In the skill folder
            </h2>
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
              <li className="font-mono">SKILL.md</li>
              {skill.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="source-heading" className="rounded-lg border bg-card p-5">
            <h2 id="source-heading" className="font-semibold text-heading">
              Source and review
            </h2>
            <dl className="mt-2 space-y-2 text-sm">
              <div>
                <dt className="text-muted-foreground">Publisher</dt>
                <dd>Anthropic</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Licence</dt>
                <dd>{skill.license ?? "No licence file in this skill's folder"}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Checked</dt>
                <dd>
                  {SKILLS_SOURCE.checkedAt} (commit{" "}
                  <span className="font-mono">{SKILLS_SOURCE.commit}</span>)
                </dd>
              </div>
            </dl>
            <a
              href={sourceUrl}
              className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              View on GitHub
              <ExternalLinkIcon className="size-3.5" aria-hidden="true" />
            </a>
            <Link
              href={report}
              className="flex min-h-11 items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
            >
              <FlagIcon className="size-3.5" aria-hidden="true" />
              Report outdated information
            </Link>
          </section>

          {related.length ? (
            <section aria-labelledby="related-heading">
              <h2 id="related-heading" className="font-semibold text-heading">
                More {skillCategoryLabel[skill.category].toLowerCase()}
              </h2>
              <ul className="mt-2">
                {related.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/skills/${s.slug}`}
                      className="flex min-h-11 items-center text-sm text-primary hover:underline"
                    >
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </aside>
      </div>
    </Container>
  );
}
