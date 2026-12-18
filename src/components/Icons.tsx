import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = (p: P) => ({
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...p,
});

export const WhatsAppIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 2.8a9.2 9.2 0 0 0-7.9 13.9L3 21l4.4-1.1A9.2 9.2 0 1 0 12 2.8z" />
    <path
      fill="currentColor"
      stroke="none"
      d="M8.6 7.4c.3-.5.8-.5 1.1 0l.8 1.6c.2.3.1.6-.1.9l-.6.7c.6 1.3 1.6 2.3 2.9 2.9l.7-.6c.2-.2.6-.3.9-.1l1.6.8c.5.3.5.8 0 1.1-.8.6-1.8.8-2.8.4-2.2-.9-3.9-2.6-4.8-4.8-.4-1-.2-2 .3-2.9z"
    />
  </svg>
);
export const PhoneIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 3h3.5l1.6 4.2-2.2 1.4a11 11 0 0 0 5.5 5.5l1.4-2.2L19 13.5V17a2 2 0 0 1-2 2A15 15 0 0 1 3 5a2 2 0 0 1 2-2z" />
  </svg>
);
export const MailIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);
export const PinIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);
export const InstagramIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);
export const FacebookIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M14.5 8H17V4.5h-2.5c-2.8 0-4.5 1.8-4.5 4.6V11H7.5v3.5H10V21h3.6v-6.5H16l.6-3.5h-3V9.3c0-.8.3-1.3.9-1.3z" />
  </svg>
);
export const XIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 4l16 16M20 4 4 20" />
  </svg>
);
export const MenuIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 7h16M4 12h16M4 17h10" />
  </svg>
);
export const CloseIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const ArrowRightIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const ArrowUpIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 19V5M6 11l6-6 6 6" />
  </svg>
);
export const ChevronLeftIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M15 5l-7 7 7 7" />
  </svg>
);
export const ChevronRightIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M9 5l7 7-7 7" />
  </svg>
);

/* Feature & process icons */
export const LeafIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15" />
    <path d="M5 19c3-4 6-7 10-9" />
  </svg>
);
export const CowIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 5c1 2 2.5 3 4.5 3h7c2 0 3.5-1 4.5-3" />
    <path d="M7.5 8 6 14c-.4 2 1 4 3 4.5h6c2-.5 3.4-2.5 3-4.5l-1.5-6" />
    <circle cx="10" cy="12" r=".8" fill="currentColor" stroke="none" />
    <circle cx="14" cy="12" r=".8" fill="currentColor" stroke="none" />
    <path d="M10 16h4" />
  </svg>
);
export const FlameIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 .3 1.6 1 2.6 2 3 0-3 .5-5.5.5-8z" />
  </svg>
);
export const SparkleIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7z" />
    <path d="M19 16c.2 1.4.9 2.1 2.3 2.3-1.4.2-2.1.9-2.3 2.3-.2-1.4-.9-2.1-2.3-2.3 1.4-.2 2.1-.9 2.3-2.3z" />
  </svg>
);
export const JarIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="6" y="3" width="12" height="4" rx="1" />
    <path d="M6.5 7h11v12a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2z" />
    <path d="M9 11.5h6M9 14h6M9 16.5h6" />
  </svg>
);
export const TempleIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 2v2M9 4h6l1 3H8zM7 7h10l1 4H6zM5 11h14l1 4H4zM3 15h18v6H3z" />
    <path d="M10 21v-3h4v3" />
  </svg>
);
export const SunIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
export const SieveIcon = (p: P) => (
  <svg {...base(p)}>
    <ellipse cx="12" cy="8" rx="9" ry="3" />
    <path d="M3 8v2c0 1.7 4 3 9 3s9-1.3 9-3V8" />
    <path d="M9 16v.01M12 17.5v.01M15 16v.01M10.5 20v.01M13.5 20v.01" strokeWidth="2.2" />
  </svg>
);
export const HandIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4.5a1.5 1.5 0 0 1 3 0V11M14 10.5V6a1.5 1.5 0 0 1 3 0v7c0 4.5-2.5 8-7 8-3 0-4.5-2-6-4.5l-1.3-2.2a1.5 1.5 0 0 1 2.5-1.6L8 15" />
  </svg>
);
export const OmIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 8c2-2 6-1.5 6 1.5S7.5 12 7 12c2.5 0 5 1 5 4s-3.5 4-6 2.5" />
    <path d="M11 12c1.5-2 4-2.5 5.5-1 1.6 1.6 1 5-.5 7" />
    <path d="M14 4.5c1 .8 2.5.8 3.5 0" />
    <circle cx="18" cy="2.8" r=".6" fill="currentColor" stroke="none" />
  </svg>
);
export const LinesIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 8h16M4 12h16M4 16h16" strokeWidth="2.2" />
  </svg>
);
export const DotIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="3.5" fill="currentColor" stroke="none" />
  </svg>
);

export const featureIcons = {
  leaf: LeafIcon,
  cow: CowIcon,
  flame: FlameIcon,
  sparkle: SparkleIcon,
  jar: JarIcon,
  temple: TempleIcon,
} as const;
