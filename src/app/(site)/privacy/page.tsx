import type { Metadata } from "next";

import { InfoPage } from "@/components/site/pages/InfoPage";
import { PRIVACY } from "@/components/site/pages/content";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What we collect, why, and your choices.",
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return <InfoPage {...PRIVACY} />;
}
