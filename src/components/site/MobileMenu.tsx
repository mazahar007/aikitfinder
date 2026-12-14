"use client";

import Link from "next/link";
import { useRef } from "react";
import { AccountControls } from "@/components/auth/account-controls";
import { NAV_GROUPS, sectionFor } from "@/lib/site/nav";
import { CloseIcon, SearchIcon } from "../directory/icons";
import { ThemeToggle } from "../directory/theme";

/** Full menu for phones and tablets: grouped links with a one-line note each, plus search. */
export function MobileMenu({ current = "/" }: { current?: string }) {
  const section = sectionFor(current);
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();
  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[var(--d-border)] text-[var(--d-muted)] hover:text-[var(--d-text)] xl:hidden"
      >
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <span className="sr-only">Open menu</span>
      </button>
      <dialog
        ref={ref}
        aria-label="Menu"
        className="dir-dialog mt-0 mr-0 ml-auto h-dvh max-h-dvh w-[min(92vw,24rem)] border-l border-[var(--d-border-strong)] bg-[var(--d-surface-solid)] p-0 text-[var(--d-text)]"
        onClick={(e) => {
          // Close when a link inside is followed or the backdrop is pressed.
          if (
            e.target === ref.current ||
            (e.target as HTMLElement).closest("a, [data-menu-account] button")
          )
            close();
        }}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-[var(--d-border)] px-5 py-4">
            <p className="font-medium">Menu</p>
            <div className="flex items-center gap-2">
              {/* The header hides its theme switch below 400px; it lives here instead. */}
              <span className="min-[400px]:hidden">
                <ThemeToggle />
              </span>
              <button
                type="button"
                onClick={close}
                className="grid h-11 w-11 place-items-center rounded-full hover:bg-[var(--d-surface-2)]"
              >
                <CloseIcon className="h-4 w-4" />
                <span className="sr-only">Close menu</span>
              </button>
            </div>
          </div>
          <form action="/search" method="get" role="search" className="px-5 pt-4">
            <label className="flex items-center gap-2 rounded-xl border border-[var(--d-border-strong)] bg-[var(--d-field)] px-3 focus-within:border-[var(--d-cyan)]">
              <SearchIcon className="h-4 w-4 text-[var(--d-cyan-text)]" />
              <span className="sr-only">Search AI tools, guides and workflows</span>
              <input
                name="q"
                type="search"
                placeholder="What do you want to do?"
                className="min-h-11 min-w-0 flex-1 bg-transparent py-2.5 text-sm focus:outline-none"
              />
            </label>
          </form>
          <nav aria-label="Menu" className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
            {NAV_GROUPS.map((g) => (
              <div key={g.title}>
                <p className="dir-mono mb-2 text-[11px] tracking-[0.18em] text-[var(--d-faint)] uppercase">
                  {g.title}
                </p>
                <ul className="space-y-0.5">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        aria-current={l.href === current || l.href === section ? "page" : undefined}
                        className="block rounded-xl border-l-2 border-transparent px-3 py-2 hover:bg-[var(--d-surface-2)] aria-[current=page]:border-[var(--d-cyan)] aria-[current=page]:bg-[var(--d-cyan-soft)]"
                      >
                        <span className="block text-sm font-medium">{l.label}</span>
                        {l.note && (
                          <span className="block text-xs text-[var(--d-faint)]">{l.note}</span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          {/* Account: log in / sign up, or account and log out (the header shows less on phones). */}
          <div
            data-menu-account
            className="grid grid-cols-2 gap-2 border-t border-[var(--d-border)] px-5 py-4"
          >
            <AccountControls
              loginClassName="min-h-11 rounded-xl border border-[var(--d-border)] text-sm font-medium hover:bg-[var(--d-surface-2)]"
              signupClassName="min-h-11 rounded-xl bg-[linear-gradient(180deg,#8b5cf6,#6d28d9)] text-sm font-semibold text-white"
              accountClassName="grid min-h-11 place-items-center rounded-xl bg-[linear-gradient(180deg,#8b5cf6,#6d28d9)] text-sm font-semibold text-white"
            />
          </div>
        </div>
      </dialog>
    </>
  );
}
