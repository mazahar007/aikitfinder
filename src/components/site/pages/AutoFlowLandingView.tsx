import Link from "next/link";
import { AUTOFLOW_STATUS, STATUS_LABEL, type Status } from "@/lib/site/status";
import { ArrowIcon, CheckIcon, ShieldIcon } from "../../directory/icons";
import { Eyebrow, Pill, SectionHead } from "../../directory/ui";

const STAGES = [
  ["Research", "Choose a topic and confirm the facts, with sources."],
  ["Script", "Narration written scene by scene. Edit, then approve."],
  ["Voice", "Pick a language and voice, or record your own."],
  ["Video", "Your images, the voiceover and subtitles, cut together."],
  ["Thumbnail & metadata", "Thumbnail, title, description, tags and chapters."],
  ["Review", "Final check. Nothing is published without your approval."],
];

const tone: Record<Status, "green" | "amber" | "plain"> = {
  live: "green",
  "needs-setup": "amber",
  planned: "plain",
};

export function AutoFlowLandingView() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 pt-14 pb-16 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:pt-20">
          <div className="space-y-6">
            <Eyebrow tone="violet">AutoFlow AI · In development</Eyebrow>
            <h1 className="text-4xl leading-[1.05] font-light tracking-tight sm:text-6xl">
              From topic to publish-ready video.
              <br />
              <span className="dir-serif">You approve every step.</span>
            </h1>
            <p className="max-w-xl text-lg text-[var(--d-muted)]">
              Research, script, voiceover, assembly, thumbnail and metadata in one workspace. Made
              for creators who publish documentary-style videos on YouTube.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/autoflow/app"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
                style={{ background: "linear-gradient(180deg, #8b5cf6, #7c3aed)" }}
              >
                Open the workspace <ArrowIcon className="h-4 w-4" />
              </Link>
              <a
                href="#status"
                className="inline-flex items-center rounded-full border border-[var(--d-border)] px-6 py-3 text-sm font-medium hover:bg-[var(--d-surface-2)]"
              >
                What works today
              </a>
            </div>
            <p className="text-sm text-[var(--d-faint)]">
              The workspace needs an account. It shows your projects; no stage can be run yet.
            </p>
          </div>
          <ol className="dir-glass space-y-2 rounded-3xl p-5 shadow-[var(--d-shadow)]">
            {STAGES.map(([t, d], i) => (
              <li key={t} className="flex gap-3 rounded-2xl p-3 hover:bg-[var(--d-surface-2)]">
                <span
                  className={`dir-mono grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs ${i === 5 ? "bg-[var(--d-cyan-soft)] text-[var(--d-cyan-text)]" : "bg-[var(--d-violet-soft)] text-[var(--d-violet-text)]"}`}
                >
                  0{i + 1}
                </span>
                <span>
                  <span className="block font-medium">{t}</span>
                  <span className="block text-sm text-[var(--d-muted)]">{d}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-20 px-4 pb-24 sm:px-6">
        <section aria-labelledby="status-h" id="status" style={{ scrollMarginTop: 96 }}>
          <SectionHead id="status-h" eyebrow="Honest status" title="What works" serif="today" />
          <ul className="divide-y divide-[var(--d-border)] overflow-hidden rounded-2xl border border-[var(--d-border)] bg-[var(--d-surface)]">
            {AUTOFLOW_STATUS.map((s) => (
              <li
                key={s.name}
                className="grid gap-2 p-4 sm:grid-cols-[14rem_1fr_auto] sm:items-center"
              >
                <span className="font-medium">{s.name}</span>
                <span className="text-sm text-[var(--d-muted)]">
                  {s.what}
                  {s.needs && <span className="text-[var(--d-faint)]"> · Needs: {s.needs}</span>}
                </span>
                <Pill tone={tone[s.status]}>{STATUS_LABEL[s.status]}</Pill>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="promise-h">
          <SectionHead
            id="promise-h"
            eyebrow="Your channel, your call"
            title="Nothing is published"
            serif="without your approval"
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Review can’t be switched off", "Every project ends with your final check."],
              ["Private by default", "Uploads are planned to go to YouTube as Private first."],
              [
                "Your own sign-in",
                "Channels connect through your own account. No shared passwords.",
              ],
              ["Many languages", "Scripts, voiceovers and subtitles in many languages."],
            ].map(([t, d]) => (
              <li
                key={t}
                className="rounded-2xl border border-[var(--d-border)] bg-[var(--d-surface)] p-5"
              >
                <ShieldIcon className="h-5 w-5 text-[var(--d-violet-text)]" />
                <p className="mt-3 font-medium">{t}</p>
                <p className="mt-1 text-sm text-[var(--d-muted)]">{d}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="dir-glass grid gap-6 rounded-3xl p-8 shadow-[var(--d-shadow)] sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-3xl font-light tracking-tight">
              Need a tool for one step? <span className="dir-serif">Find it in the directory.</span>
            </h2>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-[var(--d-faint)]">
              <CheckIcon className="h-4 w-4" /> Directory tools are not connected to AutoFlow AI
              unless we say so.
            </p>
          </div>
          <Link
            href="/directory"
            className="dir-btn-cyan inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
          >
            Explore AI tools <ArrowIcon className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </>
  );
}
