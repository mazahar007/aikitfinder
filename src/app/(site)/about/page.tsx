import type { Metadata } from "next";

import { InfoPage } from "@/components/site/pages/InfoPage";
import { ABOUT } from "@/components/site/pages/content";

export const metadata: Metadata = {
  title: "About AIKitFinder",
  description: "Why AIKitFinder exists and how we keep information accurate.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return <InfoPage {...ABOUT} />;
}
