"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { CheckIcon } from "../../directory/icons";
import { PageHero } from "../../directory/ui";

const TOPICS = [
  { value: "outdated", label: "Report outdated or wrong information" },
  { value: "suggest", label: "Suggest a tool" },
  { value: "autoflow", label: "AutoFlow AI question" },
  { value: "partnership", label: "Partnership or listing" },
  { value: "other", label: "Something else" },
];

const field =
  "w-full rounded-xl border border-[var(--d-border-strong)] bg-[var(--d-field)] min-h-11 px-3.5 py-2.5 text-[var(--d-text)] placeholder:text-[var(--d-faint)] focus:border-[var(--d-cyan)] focus:outline-none focus:ring-4 focus:ring-[var(--d-ring)]";

/** Contact form. Sends to /api/contact, which emails the owner when the email service is set up. */
export function ContactView({
  initialTopic = "other",
  about = "",
}: {
  initialTopic?: string;
  about?: string;
}) {
  const id = useId();
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const topic = TOPICS.some((t) => t.value === initialTopic) ? initialTopic : "other";

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const body = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "The message could not be sent.");
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "The message could not be sent.");
      setState("error");
    }
  }

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Contact"
        title="Tell us"
        serif="what you need"
        lead="Found something out of date, want a tool added, or have a question? Send a message and we’ll get back to you."
      />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-24 sm:px-6 lg:grid-cols-[1.4fr_1fr]">
        {state === "sent" ? (
          <div className="rounded-3xl border border-[var(--d-border-strong)] bg-[var(--d-cyan-soft)] p-8">
            <CheckIcon className="h-8 w-8 text-[var(--d-cyan-text)]" />
            <h2 className="mt-4 text-2xl font-light">Thanks, your message is on its way.</h2>
            <p className="mt-2 text-[var(--d-muted)]">
              We read every message. If you asked a question, we’ll reply to the email you gave.
            </p>
            <Link
              href="/directory"
              className="mt-6 inline-block text-sm text-[var(--d-cyan-text)] hover:underline"
            >
              Back to the directory
            </Link>
          </div>
        ) : (
          <form
            onSubmit={submit}
            className="space-y-5 rounded-3xl border border-[var(--d-border)] bg-[var(--d-surface)] p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor={`${id}-name`} className="text-sm font-medium">
                  Your name
                </label>
                <input
                  id={`${id}-name`}
                  name="name"
                  required
                  maxLength={100}
                  autoComplete="name"
                  className={field}
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor={`${id}-email`} className="text-sm font-medium">
                  Email
                </label>
                <input
                  id={`${id}-email`}
                  name="email"
                  type="email"
                  required
                  maxLength={200}
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={field}
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label htmlFor={`${id}-topic`} className="text-sm font-medium">
                Topic
              </label>
              <select id={`${id}-topic`} name="topic" defaultValue={topic} className={field}>
                {TOPICS.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label htmlFor={`${id}-about`} className="text-sm font-medium">
                Page or tool <span className="font-normal text-[var(--d-faint)]">(optional)</span>
              </label>
              <input
                id={`${id}-about`}
                name="about"
                defaultValue={about}
                maxLength={200}
                placeholder="For example: Storyreel pricing"
                className={field}
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor={`${id}-msg`} className="text-sm font-medium">
                Message
              </label>
              <textarea
                id={`${id}-msg`}
                name="message"
                required
                minLength={10}
                maxLength={4000}
                rows={6}
                className={field}
              />
            </div>
            {/* Spam trap: people never see or fill this field. */}
            <div aria-hidden className="hidden">
              <label>
                Leave empty <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            {state === "error" && (
              <p
                role="alert"
                className="rounded-xl bg-[var(--d-amber-soft)] px-3.5 py-2.5 text-sm text-[var(--d-amber)]"
              >
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={state === "sending"}
              className="dir-btn-cyan min-h-11 rounded-xl px-6 py-2.5 text-sm font-semibold disabled:opacity-60"
            >
              {state === "sending" ? "Sending…" : "Send message"}
            </button>
          </form>
        )}
        <aside className="space-y-4">
          {[
            [
              "Reporting a mistake?",
              "Name the tool and what looks wrong. A link to the official page helps us fix it faster.",
            ],
            [
              "Suggesting a tool?",
              "Tell us what it does and who it is for. We list tools on facts, and no one can pay to be listed higher.",
            ],
            [
              "Quick answers",
              "Accounts, pricing and publishing are covered in the Help section on the home page.",
            ],
          ].map(([t, d]) => (
            <div
              key={t}
              className="rounded-2xl border border-[var(--d-border)] bg-[var(--d-surface)] p-5"
            >
              <p className="font-medium">{t}</p>
              <p className="mt-1 text-sm text-[var(--d-muted)]">{d}</p>
            </div>
          ))}
          <Link
            href="/#faq"
            className="inline-block text-sm text-[var(--d-cyan-text)] hover:underline"
          >
            Read the Help section
          </Link>
        </aside>
      </div>
    </>
  );
}
