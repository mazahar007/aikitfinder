import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { InfoIcon } from "lucide-react";

import { GuideCard } from "@/components/content/cards";
import { PromptCard } from "@/components/content/prompt-card";
import { ToolLogo } from "@/components/content/tool-logo";
import { PromptFiller } from "@/components/directory/pages/PromptFiller";
import { SampleBadge } from "@/components/directory/ToolCard";
import { Breadcrumbs, Card, Pill, SampleNotice } from "@/components/directory/ui";
import { formatDate, skillLevelLabel } from "@/lib/content/labels";
import {
  getAllCategories,
  getGuides,
  getPrompt,
  getPrompts,
  getToolsBySlugs,
} from "@/lib/content/repository";
import { reveal } from "@/lib/motion";

export async function generateStaticParams() {
  const prompts = await getPrompts();
  return prompts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/prompts/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const prompt = await getPrompt(slug);
  if (!prompt) return {};
  return {
    title: `${prompt.title}: prompt with fill-in blanks`,
    description: prompt.useCase,
    alternates: { canonical: `/prompts/${prompt.slug}` },
  };
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} style={{ scrollMarginTop: 96 }}>
      <h2 id={`${id}-heading`} className="mb-4 text-2xl font-light tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  );
}

/**
 * One prompt: the site package's layout (fill-in-the-blanks, "Works with", "Source and
 * review" in a side column) with every live detail: categories, tags, all checked tools,
 * author, origin, review date and the tested state.
 */
export default async function PromptPage({ params }: PageProps<"/prompts/[slug]">) {
  const { slug } = await params;
  const prompt = await getPrompt(slug);
  if (!prompt) notFound();

  const [categories, tools, allPrompts, guides] = await Promise.all([
    getAllCategories(),
    getToolsBySlugs(prompt.toolSlugs),
    getPrompts(),
    getGuides(),
  ]);
  const categoryNames = prompt.categorySlugs
    .map((s) => categories.find((c) => c.slug === s))
    .filter((c): c is NonNullable<typeof c> => !!c);
  const relatedGuides = guides.filter((g) => g.toolSlugs.some((s) => prompt.toolSlugs.includes(s)));
  const related = allPrompts
    .filter(
      (p) =>
        p.slug !== prompt.slug &&
        (p.categorySlugs.some((c) => prompt.categorySlugs.includes(c)) ||
          p.toolSlugs.some((t) => prompt.toolSlugs.includes(t))),
    )
    .slice(0, 3);
  const toolNames = async (slugs: string[]) => (await getToolsBySlugs(slugs)).map((t) => t.name);
  const relatedWithTools = await Promise.all(
    related.map(async (p) => ({ prompt: p, names: await toolNames(p.toolSlugs) })),
  );
  const tested = prompt.tested && !prompt.isSample;
  const report = `/contact?topic=outdated&about=${encodeURIComponent(`Prompt: ${prompt.title}`)}`;

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-8 pb-8 sm:px-6 lg:pt-12">
        <Breadcrumbs
          items={[
            { label: "Directory", href: "/directory" },
            { label: "Prompts", href: "/prompts" },
            { label: prompt.title },
          ]}
        />
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Pill tone="cyan">Prompt</Pill>
            <Pill>{skillLevelLabel[prompt.skillLevel]}</Pill>
            <Pill tone={tested ? "green" : "amber"}>{tested ? "Tested" : "Not tested yet"}</Pill>
            {categoryNames.map((c) => (
              <Link
                key={c.slug}
                href={`/categories/${c.slug}`}
                className="inline-flex min-h-7 items-center rounded-full border border-[var(--d-border)] px-2.5 text-xs text-[var(--d-muted)] hover:border-[var(--d-cyan)] hover:text-[var(--d-text)]"
              >
                {c.name.replace(/^AI /, "")}
              </Link>
            ))}
            {prompt.isSample ? <SampleBadge /> : null}
          </div>
          <h1 className="text-4xl leading-[1.1] font-light tracking-tight sm:text-5xl">
            {prompt.title}
          </h1>
          <p className="max-w-2xl text-lg text-[var(--d-muted)]">{prompt.useCase}</p>
          {prompt.tags.length ? (
            <ul aria-label="Tags" className="flex flex-wrap gap-1.5">
              {prompt.tags.map((tag) => (
                <li key={tag}>
                  <Pill>#{tag}</Pill>
                </li>
              ))}
            </ul>
          ) : null}
          {prompt.isSample ? (
            <SampleNotice>
              Sample prompt written for this prototype. It uses fictional tools and has not been run
              against a real tool.
            </SampleNotice>
          ) : null}
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-24 sm:px-6 lg:grid-cols-[1fr_18rem]">
        <div className="min-w-0 space-y-12">
          <div id="use">
            <PromptFiller text={prompt.text} variables={prompt.variables} />
          </div>

          <Section id="how" title="How to use it">
            <ol className="space-y-3">
              {prompt.instructions.map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span className="dir-mono grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--d-cyan-soft)] text-xs text-[var(--d-cyan-text)]">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 text-[var(--d-muted)]">{step}</span>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="expect" title="What to expect">
            <Card className="space-y-3 p-5">
              <p>{prompt.expectedOutput}</p>
              {prompt.exampleOutput ? (
                <figure className="rounded-xl border border-dashed border-[var(--d-border-strong)] p-4">
                  <figcaption className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[var(--d-faint)] uppercase">
                    <InfoIcon className="size-3.5" aria-hidden="true" />
                    Illustrative example, not a guaranteed result
                  </figcaption>
                  <pre className="dir-mono mt-2 overflow-x-auto text-sm leading-relaxed whitespace-pre-wrap">
                    {prompt.exampleOutput}
                  </pre>
                </figure>
              ) : null}
              {prompt.caveats ? (
                <p className="text-sm">
                  <span className="font-medium text-[var(--d-amber)]">Watch out: </span>
                  <span className="text-[var(--d-muted)]">{prompt.caveats}</span>
                </p>
              ) : null}
            </Card>
          </Section>

          {relatedGuides.length ? (
            <Section id="guides" title="Related guides">
              <ul className="grid gap-4 md:grid-cols-2">
                {relatedGuides.slice(0, 2).map((g) => (
                  <li key={g.slug}>
                    <GuideCard guide={g} />
                  </li>
                ))}
              </ul>
            </Section>
          ) : null}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <Card className="p-5">
            <h2 id="tools" className="mb-3 text-sm font-semibold">
              Works with
            </h2>
            {tools.length ? (
              <ul className="space-y-1">
                {tools.map((t) => (
                  <li key={t.slug}>
                    <Link
                      href={`/tools/${t.slug}`}
                      className="flex items-center gap-3 rounded-xl p-1.5 hover:bg-[var(--d-surface-2)]"
                    >
                      <ToolLogo name={t.name} className="size-9 text-xs" />
                      <span>
                        <span className="block text-sm font-medium">{t.name}</span>
                        <span className="block text-xs text-[var(--d-faint)]">
                          Open the tool guide
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[var(--d-muted)]">
                We haven’t confirmed which tools this suits, so none are listed.
              </p>
            )}
            <p className="mt-3 text-xs text-[var(--d-faint)]">
              Only tools we have checked are listed. It may work in others too.
            </p>
          </Card>
          <Card className="p-5 text-sm">
            <h2 id="source" className="mb-3 font-semibold">
              Source and review
            </h2>
            <dl className="space-y-2 text-[var(--d-muted)]">
              <div>
                <dt className="text-xs text-[var(--d-faint)]">Author</dt>
                <dd>{prompt.author}</dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--d-faint)]">Origin</dt>
                <dd>{prompt.originNote}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt>Tested</dt>
                <dd>{tested ? "Yes" : "Not tested yet"}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt>Last reviewed</dt>
                <dd>
                  {prompt.lastReviewedAt ? formatDate(prompt.lastReviewedAt) : "Not reviewed yet"}
                </dd>
              </div>
            </dl>
            <Link
              href={report}
              className="mt-3 inline-flex min-h-10 items-center underline decoration-[var(--d-border-strong)] underline-offset-4 hover:text-[var(--d-text)]"
            >
              Report a problem with this prompt
            </Link>
          </Card>
        </aside>
      </div>

      {relatedWithTools.length ? (
        <section aria-labelledby="related-heading" className="border-t border-[var(--d-border)]">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 id="related-heading" className="mb-5 text-2xl font-light tracking-tight">
              More prompts like this
            </h2>
            <ul className="grid gap-4 md:grid-cols-3">
              {relatedWithTools.map(({ prompt: p, names }, i) => (
                <li key={p.slug} {...reveal(i)}>
                  <PromptCard prompt={p} toolNames={names} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}
