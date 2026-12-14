"use client";

import Link from "next/link";
import * as React from "react";

import type { AuthMode, AuthPrompt } from "@/components/auth/auth-provider";
import {
  logIn,
  requestPasswordReset,
  signUp,
  updatePassword,
  type AuthFormState,
} from "@/lib/auth/actions";
import { authStatus, PASSWORD_MIN_LENGTH } from "@/lib/auth/config";

/*
  Account forms in the site package's design, wired to the site's own account system:
  every form posts to a Server Action (src/lib/auth/actions.ts) that talks to Supabase
  Auth on the server and keeps the session in HttpOnly cookies. Passwords are never held
  in React state. Used by the shared dialog and by /login, /signup and /reset-password.
*/

export type { AuthMode };

export const fieldClass =
  "w-full rounded-xl border border-[var(--d-border-strong)] bg-[var(--d-field)] min-h-11 px-3.5 py-2.5 text-[var(--d-text)] placeholder:text-[var(--d-faint)] focus:border-[var(--d-cyan)] focus:outline-none focus:ring-4 focus:ring-[var(--d-ring)] disabled:opacity-60";

export const ACCOUNTS_SOON = "Accounts open soon. Everything in the directory works without one.";

function PasswordInput({
  id,
  name,
  label,
  autoComplete,
  minLength,
  hint,
  disabled,
}: {
  id: string;
  name: string;
  label: string;
  autoComplete: string;
  minLength?: number;
  hint?: string;
  disabled?: boolean;
}) {
  const [show, setShow] = React.useState(false);
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={name}
          type={show ? "text" : "password"}
          autoComplete={autoComplete}
          required
          minLength={minLength}
          maxLength={72}
          disabled={disabled}
          aria-describedby={hint ? `${id}-hint` : undefined}
          className={`${fieldClass} pr-16`}
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          disabled={disabled}
          aria-pressed={show}
          className="absolute inset-y-0 right-0 min-h-11 rounded-r-xl px-3 text-xs font-medium text-[var(--d-muted)] hover:text-[var(--d-text)]"
        >
          {show ? "Hide" : "Show"}
          <span className="sr-only"> {label.toLowerCase()}</span>
        </button>
      </div>
      {hint ? (
        <p id={`${id}-hint`} className="text-xs text-[var(--d-faint)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function FormNotice({ error, notice }: { error?: string; notice?: string }) {
  if (error)
    return (
      <p
        role="alert"
        className="rounded-xl bg-[var(--d-amber-soft)] px-3.5 py-2.5 text-sm text-[var(--d-text)]"
      >
        {error}
      </p>
    );
  if (notice)
    return (
      <p
        role="status"
        className="rounded-xl bg-[var(--d-cyan-soft)] px-3.5 py-2.5 text-sm text-[var(--d-text)]"
      >
        {notice}
      </p>
    );
  return null;
}

const submitLabel = {
  signup: ["Create account", "Creating account…"],
  login: ["Log in", "Logging in…"],
  forgot: ["Send reset link", "Sending…"],
} as const;

/**
 * Sign-up, log-in and forgot-password form. `mode` is controlled by the parent, so the
 * dialog and the account pages can each decide what switching tabs means.
 */
export function AuthForm({
  mode,
  onModeChange,
  returnTo = "/",
  prompt,
  tabs = true,
}: {
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
  returnTo?: string;
  /** Set when the form was opened for a reason (e.g. the guest search limit). */
  prompt?: AuthPrompt;
  tabs?: boolean;
}) {
  const id = React.useId();
  const disabled = !authStatus.enabled;

  // One action state per form, so a message from one is never shown under another.
  const [signupState, signupAction, signupPending] = React.useActionState<AuthFormState, FormData>(
    signUp,
    {},
  );
  const [loginState, loginAction, loginPending] = React.useActionState<AuthFormState, FormData>(
    logIn,
    {},
  );
  const [forgotState, forgotAction, forgotPending] = React.useActionState<AuthFormState, FormData>(
    requestPasswordReset,
    {},
  );
  const state = { signup: signupState, login: loginState, forgot: forgotState }[mode];
  const action = { signup: signupAction, login: loginAction, forgot: forgotAction }[mode];
  const pending = signupPending || loginPending || forgotPending;

  // Signed in: load the destination fresh so every header and page reflects it.
  const redirectTo = state.redirectTo;
  React.useEffect(() => {
    if (redirectTo) window.location.assign(redirectTo);
  }, [redirectTo]);
  const leaving = Boolean(redirectTo);
  const busy = pending || leaving;
  const [label, pendingLabel] = submitLabel[mode];

  return (
    <div className="space-y-5">
      {tabs && mode !== "forgot" && !prompt ? (
        <div
          role="tablist"
          aria-label="Account"
          className="grid grid-cols-2 rounded-xl bg-[var(--d-surface-2)] p-1 text-sm"
        >
          {(["signup", "login"] as const).map((m) => (
            <button
              key={m}
              role="tab"
              type="button"
              aria-selected={mode === m}
              onClick={() => onModeChange(m)}
              className="min-h-11 rounded-lg font-medium text-[var(--d-muted)] aria-selected:bg-[var(--d-surface-solid)] aria-selected:text-[var(--d-text)] aria-selected:shadow-sm"
            >
              {m === "signup" ? "Sign up" : "Log in"}
            </button>
          ))}
        </div>
      ) : null}

      {disabled ? (
        <p
          role="status"
          className="rounded-xl bg-[var(--d-amber-soft)] px-3.5 py-2.5 text-sm text-[var(--d-text)]"
        >
          {ACCOUNTS_SOON} Nothing you type here is sent or stored.
        </p>
      ) : null}

      <FormNotice error={state.error} notice={state.notice} />

      <form
        key={mode}
        action={disabled ? undefined : action}
        onSubmit={disabled ? (event) => event.preventDefault() : undefined}
        className="space-y-4"
        aria-label={label}
        aria-busy={busy}
      >
        <input type="hidden" name="returnTo" value={returnTo} />
        <div className="space-y-1.5">
          <label htmlFor={`${id}-email`} className="block text-sm font-medium">
            Email
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            maxLength={254}
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            defaultValue={state.email}
            placeholder="you@example.com"
            disabled={disabled}
            className={fieldClass}
          />
        </div>
        {mode !== "forgot" ? (
          <PasswordInput
            id={`${id}-pw`}
            name="password"
            label="Password"
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            minLength={mode === "signup" ? PASSWORD_MIN_LENGTH : undefined}
            hint={mode === "signup" ? `At least ${PASSWORD_MIN_LENGTH} characters.` : undefined}
            disabled={disabled}
          />
        ) : null}
        {mode === "signup" ? (
          <PasswordInput
            id={`${id}-pw2`}
            name="confirmPassword"
            label="Confirm password"
            autoComplete="new-password"
            minLength={PASSWORD_MIN_LENGTH}
            disabled={disabled}
          />
        ) : null}
        <button
          type="submit"
          disabled={disabled || busy}
          className="dir-btn-cyan min-h-11 w-full rounded-xl py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
        >
          {leaving
            ? "Signed in. One moment…"
            : pending
              ? pendingLabel
              : prompt && mode === "signup"
                ? "Create Free Account"
                : label}
        </button>
      </form>

      <div className="flex flex-wrap justify-between gap-2 text-sm">
        {mode === "login" ? (
          <button
            type="button"
            onClick={() => onModeChange("forgot")}
            className="min-h-11 text-[var(--d-cyan-text)] hover:underline"
          >
            Forgot your password?
          </button>
        ) : null}
        {mode === "forgot" ? (
          <button
            type="button"
            onClick={() => onModeChange("login")}
            className="min-h-11 text-[var(--d-cyan-text)] hover:underline"
          >
            Back to log in
          </button>
        ) : null}
        {prompt && mode !== "forgot" ? (
          <button
            type="button"
            onClick={() => onModeChange(mode === "signup" ? "login" : "signup")}
            className="min-h-11 text-[var(--d-cyan-text)] hover:underline"
          >
            {mode === "signup"
              ? "Already have an account? Sign in"
              : "New here? Create a free account"}
          </button>
        ) : null}
        {mode === "signup" ? (
          <p className="text-xs text-[var(--d-faint)]">
            By creating an account you agree to the{" "}
            <Link href="/terms" className="underline">
              terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="underline">
              privacy policy
            </Link>
            .
          </p>
        ) : null}
      </div>
    </div>
  );
}

/** Step 2 of password recovery: choose the new password (only in a session opened by a reset link). */
export function NewPasswordForm() {
  const id = React.useId();
  const [state, action, pending] = React.useActionState<AuthFormState, FormData>(
    updatePassword,
    {},
  );
  return (
    <form action={action} className="space-y-4" aria-busy={pending} aria-label="Set new password">
      <FormNotice error={state.error} />
      <PasswordInput
        id={`${id}-pw`}
        name="password"
        label="New password"
        autoComplete="new-password"
        minLength={PASSWORD_MIN_LENGTH}
        hint={`At least ${PASSWORD_MIN_LENGTH} characters.`}
      />
      <PasswordInput
        id={`${id}-pw2`}
        name="confirmPassword"
        label="Confirm new password"
        autoComplete="new-password"
        minLength={PASSWORD_MIN_LENGTH}
      />
      <button
        type="submit"
        disabled={pending}
        className="dir-btn-cyan min-h-11 w-full rounded-xl py-2.5 text-sm font-semibold disabled:opacity-60"
      >
        {pending ? "Saving…" : "Save new password"}
      </button>
    </form>
  );
}
