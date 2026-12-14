import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export const SearchIcon = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);
export const CloseIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const ArrowIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const ExternalIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </svg>
);
export const FilterIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 6h16M7 12h10M10 18h4" />
  </svg>
);
export const GridIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="4" y="4" width="7" height="7" rx="1.5" />
    <rect x="13" y="4" width="7" height="7" rx="1.5" />
    <rect x="4" y="13" width="7" height="7" rx="1.5" />
    <rect x="13" y="13" width="7" height="7" rx="1.5" />
  </svg>
);
export const ListIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />
  </svg>
);
export const CheckIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="m5 12 5 5 9-10" />
  </svg>
);
export const ShieldIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" />
  </svg>
);
export const FlaskIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3" />
  </svg>
);
export const CompareIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M8 4v16M16 4v16M4 8h4M16 16h4" />
  </svg>
);
export const BarsIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 20V10M12 20V4M19 20v-7" />
  </svg>
);

// One simple pictogram per category.
const CATEGORY_PATHS: Record<string, string> = {
  "video-generation": "M4 6h12v12H4zM16 10l4-2v8l-4-2",
  "image-generation": "M4 5h16v14H4zM4 15l4-4 4 4 3-3 5 5M15 9h.01",
  "audio-voice": "M12 4v10M8 8v6M16 8v6M4 11v3M20 11v3",
  "video-editing": "M6 4v16M18 4v16M6 8h12M6 16h12M10 12h4",
  "writing-research": "M5 19h4L19 9l-4-4L5 15v4ZM13 7l4 4",
  "coding-development": "m8 8-4 4 4 4M16 8l4 4-4 4M13 5l-2 14",
  design:
    "M12 4a8 8 0 1 0 0 16c1 0 1.5-.8 1.5-1.5S13 17 13 16s.7-1.5 1.5-1.5H17a3 3 0 0 0 3-3C20 7.5 16.4 4 12 4ZM8 11h.01M11 8h.01M15 8h.01",
  productivity: "M5 12l4 4 10-10M5 19h14",
  automation: "M13 3 4 14h7l-1 7 9-11h-7l1-7Z",
  "marketing-seo": "M4 19V5M4 19h16M8 15l4-4 3 3 5-6",
  business: "M4 8h16v11H4zM9 8V5h6v3M4 13h16",
  "data-analytics": "M5 20V10M12 20V4M19 20v-7",
};

export function CategoryIcon({ slug, ...p }: P & { slug: string }) {
  return (
    <svg {...base} {...p}>
      <path d={CATEGORY_PATHS[slug] ?? "M12 4v16M4 12h16"} />
    </svg>
  );
}
