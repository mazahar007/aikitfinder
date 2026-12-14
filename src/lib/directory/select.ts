import type { DirectoryData } from "./types";

// Pure helpers for the site package's components. No server-only imports here.

export const toolBySlug = (d: DirectoryData, slug: string) =>
  d.tools.find((t) => t.slug === slug) ?? null;
export const categoryBySlug = (d: DirectoryData, slug: string) =>
  d.categories.find((c) => c.slug === slug) ?? null;
export const toolsIn = (d: DirectoryData, category: string) =>
  d.tools.filter((t) => t.categories.includes(category));

/** "8 Oct 2026", the date style the live site uses. Fixed to UTC so server and browser agree. */
export function formatDate(iso: string): string {
  const d = new Date(`${iso.slice(0, 10)}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}
