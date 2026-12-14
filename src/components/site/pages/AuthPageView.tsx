"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";

import { AuthButton, type AuthMode } from "@/components/auth/auth-provider";
import { AuthForm } from "../auth";

const TITLES: Record<AuthMode, [string, string]> = {
  login: ["Welcome", "back"],
  signup: ["Create your", "account"],
  forgot: ["Reset your", "password"],
};

/** Two-column page frame shared by /login, /signup and /reset-password. */
export function AuthFrame({ title, children }: { title: [string, string]; children: ReactNode }) {
  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_26rem] lg:items-center lg:py-20">
      <div className="space-y-5">
        <p className="dir-mono text-[11px] tracking-[0.22em] text-[var(--d-cyan-text)] uppercase">
          One account · Two AI products
        </p>
        <h1 className="text-4xl leading-[1.1] font-light tracking-tight sm:text-5xl">
          {title[0]} <span className="dir-serif">{title[1]}</span>
        </h1>
        <ul className="space-y-2 text-[var(--d-muted)]">
          <li>• Browse the directory without an account.</li>
          <li>• Sign in to use the AutoFlow AI workspace.</li>
          <li>• Your projects are private to your account.</li>
        </ul>
        <Link
          href="/directory"
          className="inline-flex min-h-11 items-center text-sm text-[var(--d-cyan-text)] hover:underline"
        >
          Continue without an account
        </Link>
      </div>
      <div className="rounded-3xl border border-[var(--d-border-strong)] bg-[var(--d-surface)] p-6 shadow-[var(--d-shadow)]">
        {children}
      </div>
    </div>
  );
}

/** /login and /signup: the same form as the header dialog, on its own page. */
export function AuthPageView({
  mode: initial,
  returnTo,
  linkError = false,
}: {
  mode: "login" | "signup";
  returnTo: string;
  linkError?: boolean;
}) {
  const [mode, setMode] = useState<AuthMode>(initial);
  return (
    <AuthFrame title={TITLES[mode]}>
      {linkError ? (
        <p
          role="alert"
          className="mb-4 rounded-xl bg-[var(--d-amber-soft)] px-3.5 py-2.5 text-sm text-[var(--d-text)]"
        >
          That link has expired or was already used. Try again below.
        </p>
      ) : null}
      <AuthForm mode={mode} onModeChange={setMode} returnTo={returnTo} />
    </AuthFrame>
  );
}

/** Opens the shared dialog on its "forgot password" form. */
export function RequestNewLinkButton() {
  return (
    <AuthButton
      mode="forgot"
      className="dir-btn-cyan min-h-11 w-full rounded-xl py-2.5 text-sm font-semibold"
    >
      Request a new link
    </AuthButton>
  );
}
