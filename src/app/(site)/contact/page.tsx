import { Suspense } from "react";
import type { Metadata } from "next";

import { ContactView } from "@/components/site/pages/ContactView";

export const metadata: Metadata = {
  title: "Contact",
  description: "Report outdated information, suggest a tool or ask a question.",
  alternates: { canonical: "/contact" },
};

/** Reads ?topic= and ?about= (set by "Report outdated information" links). */
async function Contact({ searchParams }: { searchParams: PageProps<"/contact">["searchParams"] }) {
  const p = await searchParams;
  const s = (k: string) => (typeof p[k] === "string" ? (p[k] as string).slice(0, 200) : "");
  return (
    <ContactView
      initialTopic={s("topic") || "other"}
      about={s("about") || (s("tool") ? `Tool: ${s("tool")}` : "")}
    />
  );
}

export default function ContactPage({ searchParams }: PageProps<"/contact">) {
  return (
    <Suspense fallback={<ContactView />}>
      <Contact searchParams={searchParams} />
    </Suspense>
  );
}
