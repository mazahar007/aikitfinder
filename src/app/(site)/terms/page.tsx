import type { Metadata } from "next";

import { InfoPage } from "@/components/site/pages/InfoPage";
import { TERMS } from "@/components/site/pages/content";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The rules for using AIKitFinder and AutoFlow AI.",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return <InfoPage {...TERMS} />;
}
