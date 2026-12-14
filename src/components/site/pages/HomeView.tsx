import Link from "next/link";
import { toolsIn } from "@/lib/directory/select";
import type { DirectoryData } from "@/lib/directory/types";
import {
  ArrowIcon,
  CategoryIcon,
  CheckIcon,
  CompareIcon,
  SearchIcon,
  ShieldIcon,
} from "../../directory/icons";
import { Eyebrow, GuideCard, SampleNotice, SectionHead, ToolTile } from "../../directory/ui";

const TASKS = [
  "Make a video from a blog post",
  "Voiceover for a documentary",
  "Summarize a document",
  "Fix my code",
  "Design a thumbnail",
];

const ACTIONS = [
  {
    href: "/tools",
    title: "Find a tool",
    text: "Search by task, then filter by price and level.",
    icon: "search",
  },
  {
    href: "/compare",
    title: "Compare tools",
    text: "Up to four side by side, facts not scores.",
    icon: "compare",
  },
  {
    href: "/prompts",
    title: "Copy a prompt",
    text: "Fill in the blanks, copy, paste.",
    icon: "writing-research",
  },
  {
    href: "/guides",
    title: "Follow a guide",
    text: "Step by step, with the result to expect.",
    icon: "productivity",
  },
  {
    href: "/workflows",
    title: "Automate a job",
    text: "Chain tools into a repeatable process.",
    icon: "automation",
  },
  {
    href: "/autoflow",
    title: "Make a video",
    text: "AutoFlow AI: topic to publish-ready video.",
    icon: "video-generation",
    violet: true,
  },
] as const;

const FAQ = [
  [
    "Do I need an account?",
    "No. The directory, guides, prompts and compare all work without one. An account will let you save tools and use the AutoFlow AI workspace.",
  ],
  [
    "Is AIKitFinder free?",
    "Browsing is free. Each AI tool sets its own prices, and we show them with the date we last checked. AutoFlow AI pricing has not been announced yet.",
  ],
  [
    "How is tool information checked?",
    "Every fact links to the tool’s official source and shows when it was last checked. Anything we have not confirmed says “Not verified yet”.",
  ],
  [
    "Are the tools on the site real?",
    "Not yet. While the site is being built, every tool, guide and prompt is a fictional sample marked “Sample”.",
  ],
  [
    "Will AutoFlow AI post to my channels by itself?",
    "No. Every project ends with your review, and nothing is published without your approval.",
  ],
  [
    "What happens to my data?",
    "Your AutoFlow projects are private to your account. The privacy policy will be published before launch.",
  ],
];

function ActionIcon({ name }: { name: string }) {
  if (name === "search") return <SearchIcon className="h-5 w-5" />;
  if (name === "compare") return <CompareIcon className="h-5 w-5" />;
  return <CategoryIcon slug={name} className="h-5 w-5" />;
}

export function HomeView({ data }: { data: DirectoryData }) {
  const featured = data.tools.filter((t) => t.featured).slice(0, 4);
  const cats = data.categories.slice(0, 8);
  const guides = data.guides.slice(0, 3);
  return (
    <>
      {/* Hero: say what you want to do, or pick a product */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 pt-14 pb-16 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:pt-20">
          <div className="space-y-6">
            <Eyebrow>One account · Two AI products</Eyebrow>
            <h1 className="text-4xl leading-[1.05] font-light tracking-tight sm:text-6xl">
              Discover AI tools.
              <br />
              <span className="dir-serif">Create content with AI.</span>
            </h1>
            <p className="max-w-xl text-lg text-[var(--d-muted)]">
              Say what you want to get done. We point you to the right tool, show you how to use it,
              and help you make the video.
            </p>
            <form
              action="/search"
              method="get"
              role="search"
              className="flex max-w-xl items-center gap-2 rounded-2xl border border-[var(--d-border-strong)] bg-[var(--d-field)] p-2 shadow-[var(--d-shadow)] focus-within:border-[var(--d-cyan)] focus-within:ring-4 focus-within:ring-[var(--d-ring)]"
            >
              <SearchIcon className="ml-2 h-5 w-5 shrink-0 text-[var(--d-cyan-text)]" />
              <label htmlFor="home-q" className="sr-only">
                What do you want to do?
              </label>
              <input
                id="home-q"
                name="q"
                type="search"
                placeholder="What do you want to do?"
                autoComplete="off"
                className="min-h-11 min-w-0 flex-1 bg-transparent py-2 text-base text-[var(--d-text)] placeholder:text-[var(--d-faint)] focus:outline-none"
              />
              <button
                type="submit"
                className="dir-btn-cyan min-h-11 rounded-xl px-5 py-2.5 text-sm font-semibold"
              >
                Search
              </button>
            </form>
            <ul className="flex flex-wrap gap-2" aria-label="Example searches">
              {TASKS.map((t) => (
                <li key={t}>
                  <Link
                    href={`/search?q=${encodeURIComponent(t)}`}
                    className="block rounded-full border border-[var(--d-border)] bg-[var(--d-surface)] px-3 py-1.5 text-sm text-[var(--d-muted)] hover:border-[var(--d-cyan)] hover:text-[var(--d-text)]"
                  >
                    {t}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4">
            <Link
              href="/tools"
              className="dir-glass group rounded-3xl p-6 shadow-[var(--d-shadow)] transition-colors hover:border-[var(--d-cyan)]"
            >
              <div className="flex items-center justify-between">
                <p className="dir-mono text-[11px] tracking-[0.18em] text-[var(--d-cyan-text)] uppercase">
                  01 · Discover
                </p>
                <span className="rounded-full bg-[var(--d-cyan-soft)] px-2.5 py-0.5 text-xs text-[var(--d-cyan-text)]">
                  Available · sample data
                </span>
              </div>
              <p className="mt-3 text-2xl font-light">AI Tools Directory</p>
              <p className="mt-1 text-sm text-[var(--d-muted)]">
                {data.tools.length} tools in {data.categories.length} categories,{" "}
                {data.guides.length} guides and workflows, {data.prompts.length} prompts.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--d-cyan-text)]">
                Explore AI tools{" "}
                <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
            <Link
              href="/autoflow"
              className="dir-glass group rounded-3xl p-6 shadow-[var(--d-shadow)] transition-colors hover:border-[var(--d-violet)]"
            >
              <div className="flex items-center justify-between">
                <p className="dir-mono text-[11px] tracking-[0.18em] text-[var(--d-violet-text)] uppercase">
                  02 · Create
                </p>
                <span className="rounded-full bg-[var(--d-violet-soft)] px-2.5 py-0.5 text-xs text-[var(--d-violet-text)]">
                  In development
                </span>
              </div>
              <p className="mt-3 text-2xl font-light">AutoFlow AI</p>
              <p className="mt-1 text-sm text-[var(--d-muted)]">
                Research, script, voiceover, video, thumbnail and metadata. You approve every step.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--d-violet-text)]">
                See how it works{" "}
                <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-20 px-4 pb-24 sm:px-6">
        {data.sampleOnly && (
          <SampleNotice>
            The site is being built. Every tool, guide and prompt shown is a fictional sample marked
            “Sample”.
          </SampleNotice>
        )}

        <section aria-labelledby="h-do">
          <SectionHead id="h-do" eyebrow="Start here" title="What do you" serif="want to do?" />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ACTIONS.map((a) => (
              <li key={a.href}>
                <Link
                  href={a.href}
                  className="group flex h-full items-start gap-4 rounded-2xl border border-[var(--d-border)] bg-[var(--d-surface)] p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--d-border-strong)] hover:shadow-[var(--d-shadow)]"
                >
                  <span
                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${"violet" in a ? "bg-[var(--d-violet-soft)] text-[var(--d-violet-text)]" : "bg-[var(--d-cyan-soft)] text-[var(--d-cyan-text)]"}`}
                  >
                    <ActionIcon name={a.icon} />
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 font-medium">
                      {a.title}{" "}
                      <ArrowIcon className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                    </span>
                    <span className="mt-0.5 block text-sm text-[var(--d-muted)]">{a.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="h-cats">
          <SectionHead
            id="h-cats"
            eyebrow="Browse"
            title="Popular categories"
            action={
              <Link
                href="/categories"
                className="text-sm text-[var(--d-cyan-text)] hover:underline"
              >
                All categories
              </Link>
            }
          />
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {cats.map((c) => {
              const n = toolsIn(data, c.slug).length;
              return (
                <li key={c.slug}>
                  <Link
                    href={`/categories/${c.slug}`}
                    className="flex h-full flex-col gap-2 rounded-2xl border border-[var(--d-border)] bg-[var(--d-surface)] p-4 hover:border-[var(--d-cyan)]"
                  >
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--d-cyan-soft)] text-[var(--d-cyan-text)]">
                      <CategoryIcon slug={c.slug} className="h-5 w-5" />
                    </span>
                    <span className="text-sm leading-tight font-medium">{c.name}</span>
                    <span className="text-xs text-[var(--d-faint)]">
                      {n} tool{n === 1 ? "" : "s"}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {featured.length > 0 && (
          <section aria-labelledby="h-tools">
            <SectionHead
              id="h-tools"
              eyebrow="Beginner-friendly"
              title="Featured tools"
              action={
                <Link href="/tools" className="text-sm text-[var(--d-cyan-text)] hover:underline">
                  All tools
                </Link>
              }
            />
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((t) => (
                <li key={t.slug}>
                  <ToolTile tool={t} categories={data.categories} />
                </li>
              ))}
            </ul>
          </section>
        )}

        {guides.length > 0 && (
          <section aria-labelledby="h-learn">
            <SectionHead
              id="h-learn"
              eyebrow="Learn it · Use it"
              title="Guides"
              serif="with a clear result"
              action={
                <Link href="/guides" className="text-sm text-[var(--d-cyan-text)] hover:underline">
                  All guides
                </Link>
              }
            />
            <ul className="grid gap-4 md:grid-cols-3">
              {guides.map((g) => (
                <li key={g.slug}>
                  <GuideCard guide={g} tools={data.tools} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="h-how" id="how" style={{ scrollMarginTop: 96 }}>
          <SectionHead
            id="h-how"
            eyebrow="How it works"
            title="Find it. Learn it."
            serif="Make it."
          />
          <ol className="grid gap-4 md:grid-cols-3">
            {[
              [
                "Find the right tool",
                "Describe the job in plain words. The directory shows what each tool does, costs and where to check it.",
              ],
              [
                "Learn it fast",
                "Settings explained in plain English, copy-ready prompts and short guides with the result to expect.",
              ],
              [
                "Make the video",
                "AutoFlow AI takes a topic to a publish-ready video. You review and approve every step.",
              ],
            ].map(([t, d], i) => (
              <li
                key={t}
                className="rounded-2xl border border-[var(--d-border)] bg-[var(--d-surface)] p-6"
              >
                <span className="dir-mono text-sm text-[var(--d-cyan-text)]">0{i + 1}</span>
                <p className="mt-3 text-lg font-medium">{t}</p>
                <p className="mt-1 text-sm text-[var(--d-muted)]">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="h-trust" id="trust" style={{ scrollMarginTop: 96 }}>
          <SectionHead id="h-trust" eyebrow="Trust" title="What you can" serif="rely on" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [
                "Checked against sources",
                "Facts link to the official page with the date we checked.",
                "/editorial-policy",
              ],
              [
                "Samples are labeled",
                "Demo records say “Sample” and are never shown as verified.",
                "/editorial-policy",
              ],
              [
                "You approve publishing",
                "AutoFlow AI never posts without your explicit approval.",
                "/autoflow",
              ],
              ["Honest status", "Anything not built yet is labeled as planned.", "/about"],
            ].map(([t, d, href]) => (
              <li key={t}>
                <Link
                  href={href}
                  className="block h-full rounded-2xl border border-[var(--d-border)] bg-[var(--d-surface)] p-5 hover:border-[var(--d-border-strong)]"
                >
                  <ShieldIcon className="h-5 w-5 text-[var(--d-green)]" />
                  <p className="mt-3 font-medium">{t}</p>
                  <p className="mt-1 text-sm text-[var(--d-muted)]">{d}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="faq-h"
          id="faq"
          style={{ scrollMarginTop: 96 }}
          className="grid gap-8 lg:grid-cols-[1fr_1.6fr]"
        >
          <div className="space-y-3">
            <p className="dir-mono text-[11px] tracking-[0.22em] text-[var(--d-violet-text)] uppercase">
              Help
            </p>
            <h2 id="faq-h" className="text-3xl font-light tracking-tight">
              Questions, <span className="dir-serif">answered</span>
            </h2>
            <p className="text-[var(--d-muted)]">
              Still stuck?{" "}
              <Link href="/contact" className="text-[var(--d-cyan-text)] hover:underline">
                Contact us
              </Link>
              .
            </p>
          </div>
          <div className="space-y-3">
            {FAQ.map(([q, a]) => (
              <details
                key={q}
                className="group rounded-2xl border border-[var(--d-border)] bg-[var(--d-surface)] open:border-[var(--d-border-strong)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-medium [&::-webkit-details-marker]:hidden">
                  {q}
                  <span
                    aria-hidden
                    className="text-[var(--d-faint)] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="px-5 pb-5 text-[var(--d-muted)]">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="dir-glass rounded-3xl p-8 text-center shadow-[var(--d-shadow)] sm:p-12">
          <h2 className="text-3xl font-light tracking-tight sm:text-4xl">
            Where would you like <span className="dir-serif">to start?</span>
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/tools"
              className="dir-btn-cyan inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              Explore AI tools <ArrowIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/autoflow"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
              style={{ background: "linear-gradient(180deg, #8b5cf6, #7c3aed)" }}
            >
              Explore AutoFlow AI <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>
          <p className="mt-4 flex items-center justify-center gap-1.5 text-sm text-[var(--d-faint)]">
            <CheckIcon className="h-4 w-4" /> Browsing needs no account.
          </p>
        </section>
      </div>
    </>
  );
}
