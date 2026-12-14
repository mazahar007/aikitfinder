"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { LEGAL_NAV, NAV_GROUPS, PRIMARY_NAV, sectionFor } from "@/lib/site/nav";
import { AuthButtons } from "../site/auth-buttons";
import { MobileMenu } from "../site/MobileMenu";
import { SearchIcon } from "./icons";
import { ThemeToggle } from "./theme";

/*
  One header and one footer for the whole site: the Directory, learn pages, the AutoFlow
  landing page, account and company pages. The approved parent homepage (/) and the
  AutoFlow workspace keep their own. Pages wrap their content in
  <SiteChrome current="/path">; the Directory route group does it in its layout.
  Theme: the root layout's head script sets data-theme before paint; the tokens are in
  ./directory.css, loaded once by the root layout.
*/

export function Logo() {
  return (
    <Link
      href="/"
      className="flex min-h-11 shrink-0 items-center gap-2.5 font-semibold tracking-tight"
    >
      <span
        aria-hidden
        className="grid h-9 w-9 place-items-center rounded-xl text-white"
        style={{ background: "linear-gradient(135deg, #8b5cf6, #6d28d9)" }}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
        >
          <circle cx="10.5" cy="10.5" r="5.5" />
          <path d="m15 15 4.5 4.5" strokeLinecap="round" />
          <path d="M10.5 8v5M8 10.5h5" strokeLinecap="round" strokeWidth="1.8" />
        </svg>
      </span>
      <span className="text-lg">
        AIKit<span className="text-[var(--d-violet-text)]">Finder</span>
      </span>
      <span className="sr-only">home</span>
    </Link>
  );
}

/** `current` is the page's path; the matching header item is marked. */
export function SiteHeader({ current: given }: { current?: string }) {
  const pathname = usePathname();
  const current = given ?? pathname ?? "/";
  const section = sectionFor(current);
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--d-border)] bg-[var(--d-header)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:gap-4 sm:px-6">
        <Logo />
        <nav aria-label="Main" className="hidden flex-1 justify-center xl:flex">
          <ul className="flex items-center gap-0.5 text-sm">
            {PRIMARY_NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={section === n.href ? "page" : undefined}
                  className={`rounded-lg px-3 py-2 transition-colors hover:text-[var(--d-text)] aria-[current=page]:text-[var(--d-text)] aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8 ${
                    n.href === "/autoflow"
                      ? "text-[var(--d-violet-text)] aria-[current=page]:decoration-[var(--d-violet)]"
                      : "text-[var(--d-muted)] aria-[current=page]:decoration-[var(--d-cyan)]"
                  }`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <Link
            href="/search"
            aria-current={current === "/search" ? "page" : undefined}
            className="hidden h-11 w-11 place-items-center rounded-full border border-[var(--d-border)] text-[var(--d-muted)] hover:border-[var(--d-border-strong)] hover:text-[var(--d-text)] aria-[current=page]:border-[var(--d-cyan)] aria-[current=page]:text-[var(--d-cyan-text)] sm:grid"
          >
            <SearchIcon className="h-[18px] w-[18px]" />
            <span className="sr-only">Search</span>
          </Link>
          {/* Below 400px the theme switch is in the menu, so the header fits a 320px phone. */}
          <span className="hidden min-[400px]:contents">
            <ThemeToggle />
          </span>
          <AuthButtons />
          <MobileMenu current={current} />
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--d-border)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-xs text-sm text-[var(--d-faint)]">
            Find the right AI tool, learn it and use it. Independent guide: tool names belong to
            their owners, and listing a tool does not mean it endorses us or that we endorse it.
          </p>
        </div>
        {NAV_GROUPS.map((g) => (
          <nav key={g.title} aria-label={g.title}>
            <h2 className="dir-mono mb-3 text-[11px] tracking-[0.18em] text-[var(--d-faint)] uppercase">
              {g.title}
            </h2>
            <ul className="text-sm">
              {g.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-flex min-h-11 items-center text-[var(--d-muted)] hover:text-[var(--d-text)] lg:min-h-8"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-[var(--d-border)]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-xs text-[var(--d-faint)] sm:px-6">
          <p>
            © 2026 AIKitFinder · Product interface in English. Generated content can be
            multilingual.
          </p>
          <ul className="flex flex-wrap gap-x-4">
            {LEGAL_NAV.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-11 items-center hover:text-[var(--d-text)] lg:min-h-0"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

/** `current` defaults to the address being shown. */
export function SiteChrome({ children, current }: { children: ReactNode; current?: string }) {
  return (
    <div className="dir-root flex min-h-dvh flex-col">
      <SiteHeader current={current} />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
