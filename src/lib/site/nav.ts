// One source for the site's navigation, used by the header, the mobile menu and the footer.

export type NavLink = { href: string; label: string; note?: string };

/** Top-level links shown in the desktop header, left to right. */
export const PRIMARY_NAV: NavLink[] = [
  { href: "/tools", label: "Explore tools" },
  { href: "/categories", label: "Categories" },
  { href: "/guides", label: "Guides" },
  { href: "/prompts", label: "Prompts" },
  { href: "/workflows", label: "Workflows" },
  { href: "/skills", label: "Claude Skills" },
  { href: "/compare", label: "Compare" },
  { href: "/autoflow", label: "AutoFlow AI" },
];

/** Grouped links for the mobile menu and the footer. */
export const NAV_GROUPS: { title: string; links: NavLink[] }[] = [
  {
    title: "Find tools",
    links: [
      { href: "/directory", label: "Directory home", note: "Search by what you want to do" },
      { href: "/tools", label: "Explore tools", note: "Filter by price, level and platform" },
      { href: "/categories", label: "Categories", note: "Video, images, voice, writing, code…" },
      { href: "/compare", label: "Compare", note: "Up to four tools side by side" },
      { href: "/search", label: "Search", note: "Tools, guides, prompts, workflows and skills" },
    ],
  },
  {
    title: "Learn",
    links: [
      { href: "/guides", label: "Guides", note: "Step by step, with the result to expect" },
      { href: "/prompts", label: "Prompts", note: "Fill in the blanks and copy" },
      { href: "/workflows", label: "Workflows", note: "Chain tools into a process" },
      {
        href: "/skills",
        label: "Claude Skills Hub",
        note: "Official skills and how to install them",
      },
    ],
  },
  {
    title: "Create",
    links: [
      { href: "/autoflow", label: "AutoFlow AI", note: "Topic to publish-ready video" },
      { href: "/autoflow/app", label: "AutoFlow workspace", note: "Your video projects" },
    ],
  },
  {
    title: "AIKitFinder",
    links: [
      { href: "/about", label: "About" },
      { href: "/editorial-policy", label: "Editorial policy" },
      { href: "/contact", label: "Contact" },
      { href: "/#faq", label: "Help" },
    ],
  },
];

export const LEGAL_NAV: NavLink[] = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

/** Which header item to mark as current for a path. */
export function sectionFor(path: string): string {
  if (path.startsWith("/tools") || path.startsWith("/deals")) return "/tools";
  for (const n of PRIMARY_NAV) if (path === n.href || path.startsWith(`${n.href}/`)) return n.href;
  return path;
}
