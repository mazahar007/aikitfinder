"use client";

/*
  The one theme switch for every page that uses SiteChrome.

  It is the site's existing switch (components/theme): the inline script in the root
  layout's <head> sets data-theme on <html> before the first paint, and this button
  saves the choice under the key the site already uses for the Directory, so visitors
  keep the theme they picked before. With no saved choice, the device setting decides.
  Only the markup comes from the site package.
*/

import { useThemeToggle } from "@/components/theme/theme-toggle";
import { products } from "@/config/products";

export const THEME_KEY = products.directory.themeKey;
export type Theme = "light" | "dark";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const toggle = useThemeToggle();

  return (
    <button
      type="button"
      onClick={toggle}
      className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[var(--d-border)] text-[var(--d-muted)] transition-colors hover:border-[var(--d-border-strong)] hover:text-[var(--d-text)] ${className}`}
      title="Switch between light and dark theme"
    >
      <span className="sr-only">Switch between light and dark theme</span>
      {/* Both icons are rendered; CSS shows the one for the theme you would switch to. */}
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="dir-theme-sun h-[18px] w-[18px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
      </svg>
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="dir-theme-moon h-[18px] w-[18px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      </svg>
    </button>
  );
}
