import { Suspense } from "react";
import type { Metadata } from "next";
import { cookies } from "next/headers";

import { NewPasswordForm } from "@/components/site/auth";
import { AuthFrame, RequestNewLinkButton } from "@/components/site/pages/AuthPageView";
import { authStatus, RECOVERY_COOKIE } from "@/lib/auth/config";
import { getCurrentUser } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Choose a new password",
  robots: { index: false, follow: false },
  // Never send this address on to other sites.
  referrer: "no-referrer",
};

/**
 * Step 2 of password recovery. The reset link (via /auth/confirm) opens a session and
 * sets a short-lived HttpOnly recovery cookie bound to that user; the form is offered
 * only while both match.
 */
async function ResetPassword() {
  const user = await getCurrentUser();
  const recovery = (await cookies()).get(RECOVERY_COOKIE)?.value;

  if (!user || recovery !== user.id) {
    return (
      <div className="space-y-4">
        <h2 className="text-xl font-medium">This reset link is not valid</h2>
        <p className="text-sm text-[var(--d-muted)]">
          {authStatus.enabled
            ? "The link has expired, was already used, or was opened too long ago. Reset links work once and for one hour. Request a new one to continue."
            : "Accounts open soon. Everything in the directory works without one."}
        </p>
        {authStatus.enabled ? <RequestNewLinkButton /> : null}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-sm break-words text-[var(--d-muted)]">
        For {user.email}. After you save it, other devices signed in to this account are signed out.
      </p>
      <NewPasswordForm />
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <AuthFrame title={["Choose a new", "password"]}>
      <Suspense
        fallback={
          <p role="status" className="py-8 text-center text-sm text-[var(--d-muted)]">
            Checking your reset link…
          </p>
        }
      >
        <ResetPassword />
      </Suspense>
    </AuthFrame>
  );
}
