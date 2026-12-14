import type { Metadata } from "next";

import { InfoPage } from "@/components/site/pages/InfoPage";
import { EDITORIAL } from "@/components/site/pages/content";

export const metadata: Metadata = {
  title: "Editorial policy",
  description: "How we research, source and verify tool information.",
  alternates: { canonical: "/editorial-policy" },
};

export default function Page() {
  return <InfoPage {...EDITORIAL} />;
}
