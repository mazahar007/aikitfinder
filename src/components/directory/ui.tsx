import Link from "next/link";
import type { ReactNode } from "react";
import { formatDate } from "@/lib/directory/select";
import type {
  DirectoryCategory,
  DirectoryGuide,
  DirectoryPrompt,
  DirectoryTool,
} from "@/lib/directory/types";
import { ArrowIcon, FlaskIcon } from "./icons";
import { SampleBadge, ToolMark, VerificationBadge } from "./ToolCard";

// Building blocks shared by the inner directory pages. Server-safe.

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[var(--d-faint)]">
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden>/</span>}
            {c.href ? (
              <Link
                href={c.href}
                className="inline-flex min-h-11 items-center hover:text-[var(--d-text)] lg:min-h-0"
              >
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-[var(--d-muted)]">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Eyebrow({
  children,
  tone = "cyan",
}: {
  children: ReactNode;
  tone?: "cyan" | "violet";
}) {
  return (
    <p
      className={`dir-mono flex items-center gap-3 text-[11px] tracking-[0.22em] uppercase ${tone === "cyan" ? "text-[var(--d-cyan-text)]" : "text-[var(--d-violet-text)]"}`}
    >
      <span
        aria-hidden
        className={`h-px w-8 ${tone === "cyan" ? "bg-[var(--d-cyan)]" : "bg-[var(--d-violet)]"}`}
      />
      {children}
    </p>
  );
}

/** Page header: breadcrumb, mono eyebrow, light headline with an italic serif part, lead line. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  serif,
  lead,
  children,
  aside,
}: {
  crumbs?: Crumb[];
  eyebrow: string;
  title: ReactNode;
  serif?: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative">
      <div
        className={`mx-auto max-w-7xl px-4 pt-10 pb-10 sm:px-6 lg:pt-14 ${aside ? "grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end" : ""}`}
      >
        <div className="space-y-5">
          {crumbs && <Breadcrumbs items={crumbs} />}
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="max-w-3xl text-4xl leading-[1.08] font-light tracking-tight sm:text-5xl">
            {title}
            {serif && (
              <>
                {" "}
                <span className="dir-serif">{serif}</span>
              </>
            )}
          </h1>
          {lead && <p className="max-w-2xl text-lg text-[var(--d-muted)]">{lead}</p>}
          {children}
        </div>
        {aside}
      </div>
    </section>
  );
}

export function SampleNotice({ children }: { children?: ReactNode }) {
  return (
    <p className="flex items-start gap-2 rounded-2xl border border-[var(--d-amber-soft)] bg-[var(--d-amber-soft)] px-4 py-3 text-sm text-[var(--d-amber)]">
      <FlaskIcon className="mt-0.5 h-4 w-4 shrink-0" />
      <span>
        {children ??
          "Everything on this page is fictional sample data used to test the design. Links go to example.com."}
      </span>
    </p>
  );
}

export function SectionHead({
  id,
  eyebrow,
  title,
  serif,
  action,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  serif?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="space-y-2">
        {eyebrow && (
          <p className="dir-mono text-[11px] tracking-[0.22em] text-[var(--d-violet-text)] uppercase">
            {eyebrow}
          </p>
        )}
        <h2
          id={id}
          className="text-2xl font-light tracking-tight sm:text-3xl"
          style={{ scrollMarginTop: 96 }}
        >
          {title} {serif && <span className="dir-serif">{serif}</span>}
        </h2>
      </div>
      {action}
    </div>
  );
}

export function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1.5 text-sm font-medium text-[var(--d-cyan-text)] hover:underline"
    >
      {children}
      <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export function Pill({
  children,
  tone = "plain",
}: {
  children: ReactNode;
  tone?: "plain" | "cyan" | "violet" | "amber" | "green";
}) {
  const cls = {
    plain: "bg-[var(--d-surface-2)] text-[var(--d-muted)]",
    cyan: "bg-[var(--d-cyan-soft)] text-[var(--d-cyan-text)]",
    violet: "bg-[var(--d-violet-soft)] text-[var(--d-violet-text)]",
    amber: "bg-[var(--d-amber-soft)] text-[var(--d-amber)]",
    green: "bg-[var(--d-cyan-soft)] text-[var(--d-green)]",
  }[tone];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${cls}`}
    >
      {children}
    </span>
  );
}

export function Card({
  children,
  className = "",
  as: As = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "section" | "li";
}) {
  return (
    <As
      className={`rounded-2xl border border-[var(--d-border)] bg-[var(--d-surface)] ${className}`}
    >
      {children}
    </As>
  );
}

/** Shows [parts] of a prompt as highlighted slots the reader replaces. */
export function PromptText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("[") && p.endsWith("]") ? (
          <mark key={i} className="dir-slot">
            {p}
          </mark>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

/** A linked tool card for lists on inner pages. The whole card is the link. */
export function ToolTile({
  tool,
  categories,
  extra,
}: {
  tool: DirectoryTool;
  categories: DirectoryCategory[];
  extra?: ReactNode;
}) {
  const cat = categories.find((c) => c.slug === tool.categories[0]);
  return (
    <article className="group relative flex h-full flex-col gap-3 rounded-2xl border border-[var(--d-border)] bg-[var(--d-surface)] p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--d-border-strong)] hover:shadow-[var(--d-shadow)]">
      <div className="flex items-start gap-3">
        <ToolMark tool={tool} />
        <div className="min-w-0">
          <h3 className="leading-tight font-semibold">
            <Link
              href={`/tools/${tool.slug}`}
              className="after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-[var(--d-ring)]"
            >
              {tool.name}
            </Link>
          </h3>
          <p className="mt-0.5 text-xs text-[var(--d-faint)]">{cat?.name}</p>
        </div>
      </div>
      <p className="line-clamp-2 text-sm leading-relaxed text-[var(--d-muted)]">{tool.tagline}</p>
      <div className="flex flex-wrap gap-1.5">
        <Pill tone="cyan">{tool.pricing ?? "Price not checked"}</Pill>
        <Pill>{tool.level}</Pill>
        {tool.hasApi && <Pill tone="violet">API</Pill>}
      </div>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[var(--d-border)] pt-3">
        <div className="flex items-center gap-2">
          <VerificationBadge tool={tool} />
          {tool.isSample && <SampleBadge />}
        </div>
        {extra && <div className="relative z-10">{extra}</div>}
      </div>
    </article>
  );
}

export function guideHref(g: DirectoryGuide) {
  return `/${g.kind === "guide" ? "guides" : "workflows"}/${g.slug}`;
}

export function GuideCard({ guide, tools }: { guide: DirectoryGuide; tools: DirectoryTool[] }) {
  const names = guide.tools.map((s) => tools.find((t) => t.slug === s)?.name).filter(Boolean);
  const automatable = guide.steps?.filter((s) => s.automatable).length ?? 0;
  return (
    <article className="group relative flex h-full flex-col gap-3 rounded-2xl border border-[var(--d-border)] bg-[var(--d-surface)] p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--d-border-strong)] hover:shadow-[var(--d-shadow)]">
      <div className="flex items-center gap-2">
        <Pill tone={guide.kind === "guide" ? "cyan" : "violet"}>
          {guide.kind === "guide" ? "Guide" : "Workflow"}
        </Pill>
        {guide.isSample && <SampleBadge />}
      </div>
      <h3 className="text-lg leading-snug font-medium">
        <Link
          href={guideHref(guide)}
          className="after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-[var(--d-ring)]"
        >
          {guide.title}
        </Link>
      </h3>
      <p className="text-sm leading-relaxed text-[var(--d-muted)]">{guide.summary}</p>
      <p className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-2 text-xs text-[var(--d-faint)]">
        <span>{guide.level}</span>
        <span>{guide.minutes} min</span>
        {guide.kind === "workflow" && guide.steps && (
          <span>
            {guide.steps.length} steps{automatable ? ` (${automatable} can be automated)` : ""}
          </span>
        )}
        {guide.kind === "guide" && names.length > 0 && <span>· {names.join(", ")}</span>}
      </p>
    </article>
  );
}

export function PromptCard({
  prompt,
  tool,
  actions,
  href,
}: {
  prompt: DirectoryPrompt;
  tool?: DirectoryTool | null;
  actions?: ReactNode;
  href?: string;
}) {
  return (
    <article className="flex h-full flex-col gap-3 rounded-2xl border border-[var(--d-border)] bg-[var(--d-surface)] p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {tool && <ToolMark tool={tool} />}
          <div>
            <h3 className="leading-tight font-semibold">
              {href ? (
                <Link href={href} className="hover:underline">
                  {prompt.title}
                </Link>
              ) : (
                prompt.title
              )}
            </h3>
            <p className="mt-0.5 text-xs text-[var(--d-faint)]">
              {tool ? (
                <Link href={`/tools/${tool.slug}#prompts`} className="hover:text-[var(--d-text)]">
                  {tool.name}
                </Link>
              ) : null}
              {tool ? " · " : ""}
              {prompt.level}
            </p>
          </div>
        </div>
        {prompt.isSample && <SampleBadge />}
      </div>
      <p className="text-sm text-[var(--d-muted)]">{prompt.purpose}</p>
      <p className="rounded-xl border border-[var(--d-border)] bg-[var(--d-field)] p-3.5 text-sm leading-relaxed">
        <PromptText text={prompt.text} />
      </p>
      <p className="text-sm">
        <span className="font-medium">Expect: </span>
        <span className="text-[var(--d-muted)]">{prompt.expect}</span>
      </p>
      {prompt.watch && (
        <p className="text-sm">
          <span className="font-medium text-[var(--d-amber)]">Watch out: </span>
          <span className="text-[var(--d-muted)]">{prompt.watch}</span>
        </p>
      )}
      {actions && <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">{actions}</div>}
    </article>
  );
}

export function Updated({ iso, label = "Updated" }: { iso: string; label?: string }) {
  return (
    <span>
      {label} <time dateTime={iso}>{formatDate(iso)}</time>
    </span>
  );
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-[var(--d-border-strong)] px-6 py-12 text-center">
      <p className="text-lg font-medium">{title}</p>
      {children && (
        <div className="mx-auto mt-2 max-w-md text-sm text-[var(--d-muted)]">{children}</div>
      )}
    </div>
  );
}
