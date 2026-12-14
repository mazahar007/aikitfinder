import type { Metadata } from "next";

import { AutoFlowLandingView } from "@/components/site/pages/AutoFlowLandingView";

export const metadata: Metadata = {
  title: { absolute: "AutoFlow AI: plan and produce video content | AIKitFinder" },
  description:
    "Research, script, voiceover, video, thumbnail and metadata in one workspace. You approve every step. In development.",
  alternates: { canonical: "/autoflow" },
};

export default function AutoFlowPage() {
  return <AutoFlowLandingView />;
}
