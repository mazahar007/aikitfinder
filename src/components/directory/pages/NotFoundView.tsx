import Link from "next/link";

export function NotFoundView({ what = "page" }: { what?: string }) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-28 text-center sm:px-6">
      <p className="dir-mono text-[11px] tracking-[0.22em] text-[var(--d-cyan-text)] uppercase">
        404
      </p>
      <h1 className="mt-4 text-4xl font-light tracking-tight">
        We couldn’t find that <span className="dir-serif">{what}</span>
      </h1>
      <p className="mt-4 text-[var(--d-muted)]">
        It may have been renamed or removed. Try a search, or start from the directory.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/search"
          className="dir-btn-cyan inline-flex min-h-11 items-center rounded-full px-5 py-2.5 text-sm font-semibold"
        >
          Search the directory
        </Link>
        <Link
          href="/directory"
          className="inline-flex min-h-11 items-center rounded-full border border-[var(--d-border)] px-5 py-2.5 text-sm font-medium hover:bg-[var(--d-surface-2)]"
        >
          Directory home
        </Link>
      </div>
    </div>
  );
}
