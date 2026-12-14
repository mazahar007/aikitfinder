import Link from "next/link";
import type { ComponentProps } from "react";
import type { InfoPage } from "./InfoPage";

type Page = Omit<ComponentProps<typeof InfoPage>, "after">;

/*
  Page text for About, Editorial policy, Privacy and Terms.
  About and Editorial policy restate what the site already promises on its home page.
  Privacy and Terms are outlines only, marked Draft: they are not legal advice and must be
  written or reviewed by the owner (ideally with a lawyer) before launch.
*/

export const ABOUT: Page = {
  crumb: "About",
  eyebrow: "About",
  title: "Find the right AI tool.",
  serif: "Then make something with it.",
  lead: "AIKitFinder helps people choose AI tools, learn them quickly and put them to work, with honest facts and clear labels.",
  draft:
    "Draft text based on what the site already says. Add who runs AIKitFinder and how to reach you before launch.",
  sections: [
    {
      id: "what",
      title: "What AIKitFinder is",
      body: (
        <>
          <p>AIKitFinder is home to two separate products that share one account:</p>
          <ul>
            <li>
              <strong>The AI Tools Directory</strong> explains what each tool does, what it costs,
              how hard it is to learn and where to check the facts. It also has guides, prompts and
              workflows. Browsing needs no account.
            </li>
            <li>
              <strong>AutoFlow AI</strong> is a studio that takes a video from topic to a
              publish-ready package: research, script, voiceover, assembly, thumbnail and metadata.
              You approve every step.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "how",
      title: "How we work",
      body: (
        <ul>
          <li>
            Every fact on a tool page links to an official source and shows the date we last checked
            it.
          </li>
          <li>
            Anything we have not confirmed says “Not verified yet”. That does not mean the tool
            lacks it.
          </li>
          <li>Sample records are marked “Sample” and never shown as verified.</li>
          <li>
            We show facts, not scores or rankings, so you can decide what matters for your task.
          </li>
        </ul>
      ),
    },
    {
      id: "money",
      title: "How the site is paid for",
      body: (
        <p>
          Some links to tools or deals may earn us a commission. That never changes what we write
          about a tool, and links that do are labeled. See the{" "}
          <Link href="/editorial-policy" className="text-[var(--d-cyan-text)] hover:underline">
            editorial policy
          </Link>
          .
        </p>
      ),
    },
    {
      id: "who",
      title: "Who we are",
      body: <p>[Add a short paragraph about who runs AIKitFinder and why.]</p>,
    },
  ],
};

export const EDITORIAL: Page = {
  crumb: "Editorial policy",
  eyebrow: "Editorial policy",
  title: "How we research,",
  serif: "source and check",
  lead: "What every label on a tool page means, where the facts come from and how to tell us when something is out of date.",
  draft:
    "Draft based on the site’s own promises. Check that every rule here matches how you actually work before launch.",
  sections: [
    {
      id: "sources",
      title: "Where facts come from",
      body: (
        <ul>
          <li>
            Prices, plans, features and limits come from the tool’s official site, docs or help
            centre.
          </li>
          <li>Each source is linked on the tool page with the date it was checked.</li>
          <li>
            Prices change often. If a price was checked a while ago, we say so instead of showing it
            as current.
          </li>
        </ul>
      ),
    },
    {
      id: "labels",
      title: "What the labels mean",
      body: (
        <ul>
          <li>
            <strong>Verified:</strong> confirmed against an official source on the date shown.
          </li>
          <li>
            <strong>Needs a re-check:</strong> was verified, but the source has changed or the check
            is old.
          </li>
          <li>
            <strong>Not verified yet:</strong> we have not confirmed it. It does not mean the tool
            lacks it.
          </li>
          <li>
            <strong>Sample:</strong> fictional data used while the site is being built.
          </li>
          <li>
            <strong>Not tested yet</strong> (prompts): the prompt has not been run in a real tool.
          </li>
        </ul>
      ),
    },
    {
      id: "independence",
      title: "Independence and affiliate links",
      body: (
        <ul>
          <li>Tools cannot pay to be listed higher or described more kindly.</li>
          <li>We do not give scores or rankings. Compare shows facts side by side.</li>
          <li>
            Some links may earn a commission. Those links are labeled, and they never decide what we
            write.
          </li>
        </ul>
      ),
    },
    {
      id: "corrections",
      title: "Corrections",
      body: (
        <p>
          Every tool page has “Report outdated or wrong information”. You can also{" "}
          <Link
            href="/contact?topic=outdated"
            className="text-[var(--d-cyan-text)] hover:underline"
          >
            contact us
          </Link>
          . We check reports and update the page with a new date.
        </p>
      ),
    },
  ],
};

const outline = (items: string[]) => (
  <ul>
    {items.map((i) => (
      <li key={i}>{i}</li>
    ))}
  </ul>
);

export const PRIVACY: Page = {
  crumb: "Privacy",
  eyebrow: "Legal",
  title: "Privacy policy",
  lead: "What we collect, why, and the choices you have.",
  draft:
    "Outline only, not legal advice. Write or review the final policy (ideally with a lawyer) before launch, and before accounts or the contact form go live.",
  sections: [
    {
      id: "collect",
      title: "What we collect",
      body: outline([
        "Account: email address and a password (stored by our sign-in provider).",
        "AutoFlow AI projects you create and the files you upload.",
        "Messages you send through the contact form.",
        "Basic, privacy-friendly usage statistics (if analytics is added).",
      ]),
    },
    {
      id: "use",
      title: "How we use it",
      body: outline([
        "To run your account and your AutoFlow AI workspace.",
        "To answer messages and fix reported errors.",
        "We do not sell personal data.",
      ]),
    },
    {
      id: "providers",
      title: "Services we use",
      body: outline([
        "[Hosting provider]",
        "[Sign-in and database provider]",
        "[AI providers used by AutoFlow AI, when connected]",
        "[Email provider for the contact form]",
      ]),
    },
    {
      id: "choices",
      title: "Your choices",
      body: outline([
        "See, export or delete your data by contacting us.",
        "Delete your account at any time.",
        "Theme and compare choices are kept only in your own browser.",
      ]),
    },
    { id: "contact", title: "Contact", body: <p>[How to reach you about privacy.]</p> },
  ],
};

export const TERMS: Page = {
  crumb: "Terms",
  eyebrow: "Legal",
  title: "Terms of use",
  lead: "The rules for using AIKitFinder and AutoFlow AI.",
  draft:
    "Outline only, not legal advice. Write or review the final terms (ideally with a lawyer) before launch.",
  sections: [
    {
      id: "use",
      title: "Using the site",
      body: outline([
        "Browsing the directory is free and needs no account.",
        "Tool information is provided as a guide; check the official site before you buy.",
      ]),
    },
    {
      id: "accounts",
      title: "Accounts",
      body: outline([
        "Keep your password safe; you are responsible for activity on your account.",
        "We may close accounts that misuse the service.",
      ]),
    },
    {
      id: "content",
      title: "Your content in AutoFlow AI",
      body: outline([
        "You own what you create and upload.",
        "You are responsible for having the rights to images, music and text you use.",
        "Nothing is published without your approval.",
      ]),
    },
    { id: "liability", title: "Limits of liability", body: <p>[To be written.]</p> },
    {
      id: "changes",
      title: "Changes to these terms",
      body: <p>[How you will tell users about changes.]</p>,
    },
  ],
};
