// Tool mark and status badges from the site package. Server-safe.

import type { DirectoryTool } from "@/lib/directory/types";
import { FlaskIcon, ShieldIcon } from "./icons";

const HUES: Record<string, [string, string]> = {
  "video-generation": ["#8b5cf6", "#ec4899"],
  "image-generation": ["#f472b6", "#fb923c"],
  "audio-voice": ["#22d3ee", "#6366f1"],
  "video-editing": ["#a855f7", "#6366f1"],
  "writing-research": ["#34d399", "#06b6d4"],
  "coding-development": ["#60a5fa", "#22d3ee"],
  design: ["#f472b6", "#a855f7"],
  productivity: ["#facc15", "#fb923c"],
  automation: ["#fbbf24", "#f43f5e"],
  "marketing-seo": ["#4ade80", "#22d3ee"],
  business: ["#94a3b8", "#6366f1"],
  "data-analytics": ["#38bdf8", "#818cf8"],
};

export function ToolMark({ tool, size = "md" }: { tool: DirectoryTool; size?: "md" | "lg" }) {
  const [a, b] = HUES[tool.categories[0]] ?? ["#8b5cf6", "#22d3ee"];
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-xl font-semibold text-white ${size === "lg" ? "h-14 w-14 text-2xl" : "h-11 w-11 text-lg"}`}
      style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}
    >
      {tool.name[0]}
    </span>
  );
}

export function VerificationBadge({ tool }: { tool: DirectoryTool }) {
  if (tool.verification === "verified")
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--d-green)]">
        <ShieldIcon className="h-3.5 w-3.5" /> Verified
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 text-[11px] text-[var(--d-faint)]">
      <ShieldIcon className="h-3.5 w-3.5" />{" "}
      {tool.verification === "needs_check" ? "Needs a re-check" : "Not verified yet"}
    </span>
  );
}

export function SampleBadge() {
  return (
    <span
      title="Fictional sample data for the prototype"
      className="inline-flex items-center gap-1 rounded-full bg-[var(--d-amber-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--d-amber)]"
    >
      <FlaskIcon className="h-3 w-3" /> Sample
    </span>
  );
}
