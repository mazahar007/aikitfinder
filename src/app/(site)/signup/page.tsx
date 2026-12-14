import { Suspense } from "react";
import type { Metadata } from "next";

import { AuthPageView } from "@/components/site/pages/AuthPageView";
import { safeReturnPath } from "@/lib/auth/return-path";

export const metadata: Metadata = {
  title: "Create your account",
  robots: { index: false, follow: true },
};

/** Reads ?next= (where to go after signing in) and ?error=link. */
async function Form({ searchParams }: { searchParams: PageProps<"/signup">["searchParams"] }) {
  const p = await searchParams;
  const next = typeof p.next === "string" ? p.next : null;
  return (
    <AuthPageView
      mode="signup"
      returnTo={safeReturnPath(next, "/account")}
      linkError={p.error === "link"}
    />
  );
}

export default function Page({ searchParams }: PageProps<"/signup">) {
  return (
    <Suspense fallback={<AuthPageView mode="signup" returnTo="/account" />}>
      <Form searchParams={searchParams} />
    </Suspense>
  );
}
