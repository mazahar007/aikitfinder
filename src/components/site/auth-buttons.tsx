"use client";

import { AccountControls } from "@/components/auth/account-controls";

/** Shown from the sm breakpoint up; on phones the dialog's tabs and the menu offer log in. */
const outline =
  "hidden min-h-11 items-center whitespace-nowrap rounded-full border border-[var(--d-border)] px-4 text-sm font-medium hover:bg-[var(--d-surface-2)] disabled:opacity-60 sm:inline-flex";
const filled =
  "hidden min-h-11 items-center whitespace-nowrap rounded-full bg-[linear-gradient(180deg,#8b5cf6,#6d28d9)] px-4 text-sm font-semibold text-white min-[360px]:inline-flex";

/**
 * Log in / Sign up in the header, or Account and Log out when signed in. Opens the one
 * shared account dialog (AuthProvider), so every page uses the same flow.
 */
export function AuthButtons({ compact = false }: { compact?: boolean }) {
  return (
    <AccountControls
      loginClassName={outline}
      signupClassName={filled}
      logoutClassName={outline}
      showLogin={!compact}
    />
  );
}
