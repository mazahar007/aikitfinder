"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { XIcon } from "lucide-react";

import type { AuthMode, AuthPrompt } from "@/components/auth/auth-provider";
import { AuthForm } from "@/components/site/auth";
import { siteConfig } from "@/config/site";

const copy = {
  signup: {
    title: `Create your ${siteConfig.name} account`,
    description: "One account for the Directory and AutoFlow AI.",
  },
  login: {
    title: "Welcome back",
    description: "One account for the Directory and AutoFlow AI.",
  },
  forgot: {
    title: "Reset your password",
    description: "Enter your account email and we will send you a link to choose a new password.",
  },
} as const;

/**
 * The shared Sign up / Log in / Forgot password dialog, in the site package's design.
 * Built on Radix Dialog: focus is trapped, Escape closes it, and focus returns to the
 * control that opened it. On phones it is a bottom sheet.
 *
 * The form itself (components/site/auth.tsx) posts to Server Actions; passwords never
 * touch client-side state. If accounts are not configured the form says accounts open
 * soon and nothing typed is sent.
 */
export function AuthDialog({
  open,
  mode,
  returnTo,
  returnLabel,
  prompt,
  onModeChange,
  onOpenChange,
}: {
  open: boolean;
  mode: AuthMode;
  returnTo?: string;
  returnLabel?: string;
  /** Why the dialog was opened, when it was not the visitor's own choice. */
  prompt?: AuthPrompt;
  onModeChange: (mode: AuthMode) => void;
  onOpenChange: (open: boolean) => void;
}) {
  const id = React.useId();
  const text = copy[mode];
  const usePrompt = prompt && mode !== "forgot";

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[rgb(5_4_18/0.6)] backdrop-blur-[3px]" />
        <Dialog.Content
          aria-describedby={`${id}-desc`}
          className={[
            "fixed z-50 w-full overflow-hidden border border-[var(--d-border-strong)] bg-[var(--d-surface-solid)] text-[var(--d-text)] shadow-[var(--d-shadow)] focus:outline-none",
            // phone: bottom sheet
            "inset-x-0 bottom-0 max-h-[92dvh] overflow-y-auto rounded-t-3xl px-6 pt-4 pb-7",
            // larger screens: centered dialog
            "sm:inset-auto sm:top-1/2 sm:left-1/2 sm:max-h-[94dvh] sm:w-[min(92vw,26rem)] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-3xl sm:p-6",
          ].join(" ")}
        >
          <span
            aria-hidden="true"
            className="mx-auto mb-5 block h-1.5 w-11 rounded-full bg-[var(--d-border-strong)] sm:hidden"
          />
          <div className="flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="text-xl font-medium">
                {usePrompt ? prompt.title : text.title}
              </Dialog.Title>
              <Dialog.Description id={`${id}-desc`} className="mt-1 text-sm text-[var(--d-muted)]">
                {usePrompt ? prompt.description : text.description}
              </Dialog.Description>
            </div>
            <Dialog.Close className="grid size-10 shrink-0 place-items-center rounded-full text-[var(--d-muted)] hover:bg-[var(--d-surface-2)] hover:text-[var(--d-text)]">
              <XIcon className="size-4" aria-hidden="true" />
              <span className="sr-only">Close</span>
            </Dialog.Close>
          </div>

          <div className="mt-5">
            <AuthForm
              mode={mode}
              onModeChange={onModeChange}
              returnTo={returnTo ?? "/"}
              prompt={prompt}
            />
          </div>

          {usePrompt && prompt.note ? (
            <p className="mt-4 text-sm text-[var(--d-muted)]">{prompt.note}</p>
          ) : null}

          {returnLabel && mode !== "forgot" ? (
            <p className="mt-4 text-sm text-[var(--d-muted)]">
              After you {mode === "signup" ? "sign up" : "log in"} you will continue to{" "}
              <span className="font-medium text-[var(--d-text)]">{returnLabel}</span>.
            </p>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
