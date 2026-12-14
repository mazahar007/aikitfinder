import type { ReactNode } from "react";
import { OnThisPage } from "../../directory/client";
import { PageHero, Pill } from "../../directory/ui";

/** Layout for About, Editorial policy, Privacy and Terms: hero, "On this page", readable sections. */
export function InfoPage({
  crumb,
  eyebrow,
  title,
  serif,
  lead,
  draft,
  updated,
  sections,
  after,
}: {
  crumb: string;
  eyebrow: string;
  title: string;
  serif?: string;
  lead: string;
  /** Shows a "Draft" notice: text the owner must review before launch. */
  draft?: string;
  updated?: string;
  sections: { id: string; title: string; body: ReactNode }[];
  after?: ReactNode;
}) {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: crumb }]}
        eyebrow={eyebrow}
        title={title}
        serif={serif}
        lead={lead}
      >
        <div className="flex flex-wrap items-center gap-2 text-sm text-[var(--d-faint)]">
          {draft && <Pill tone="amber">Draft</Pill>}
          {updated && <span>Last updated {updated}</span>}
        </div>
      </PageHero>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-24 sm:px-6 lg:grid-cols-[13rem_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <OnThisPage items={sections.map(({ id, title }) => ({ id, label: title }))} />
          </div>
        </aside>
        <div className="max-w-3xl min-w-0 space-y-12">
          {draft && (
            <p className="rounded-2xl border border-[var(--d-amber-soft)] bg-[var(--d-amber-soft)] px-4 py-3 text-sm text-[var(--d-amber)]">
              {draft}
            </p>
          )}
          {sections.map((s) => (
            <section key={s.id} aria-labelledby={s.id}>
              <h2
                id={s.id}
                className="mb-4 text-2xl font-light tracking-tight"
                style={{ scrollMarginTop: 96 }}
              >
                {s.title}
              </h2>
              <div className="dir-prose space-y-3 leading-relaxed text-[var(--d-muted)] [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-[var(--d-text)] [&_ul]:space-y-1.5">
                {s.body}
              </div>
            </section>
          ))}
          {after}
        </div>
      </div>
    </>
  );
}
