import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = (props: IconProps) => ({
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  width: 24,
  height: 24,
  ...props,
});

export const ArrowRightIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export const ArrowUpRightIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M7 17 17 7" />
    <path d="M7 7h10v10" />
  </svg>
);

export const ArrowLeftIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M19 12H5" />
    <path d="m11 18-6-6 6-6" />
  </svg>
);

export const ChevronDownIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const MenuIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M4 6h16" />
    <path d="M4 12h16" />
    <path d="M4 18h16" />
  </svg>
);

export const CloseIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

export const PhoneIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

export const MailIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

export const PinIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const PlusIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M12 5v14" />
    <path d="M5 12h14" />
  </svg>
);

export const PlayIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <polygon points="6 3 20 12 6 21 6 3" fill="currentColor" stroke="none" />
  </svg>
);

export const StarIcon = (props: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    width={24}
    height={24}
    {...props}
  >
    <path d="M12 2l2.9 6.26 6.85.62-5.18 4.53 1.53 6.7L12 16.86 5.9 20.1l1.53-6.7L2.25 8.88l6.85-.62L12 2z" />
  </svg>
);

export const SparkleIcon = (props: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    width={24}
    height={24}
    {...props}
  >
    <path d="M12 2l1.8 5.6a1 1 0 0 0 .63.63L20 10l-5.57 1.79a1 1 0 0 0-.62.62L12 18l-1.8-5.59a1 1 0 0 0-.63-.62L4 10l5.57-1.77a1 1 0 0 0 .63-.63L12 2z" />
  </svg>
);

export const FingerprintIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M12 11a4 4 0 0 0-4 4v1a9 9 0 0 0 15 0v-1a4 4 0 0 0-8 0" />
    <path d="M12 11a4 4 0 0 1 4 4v1a9 9 0 0 1-15 0v-1a4 4 0 0 1 4-4" />
    <path d="M4 18a6 6 0 0 1 12 0" />
    <path d="M21 15.5a9 9 0 0 1-1 4.1" />
  </svg>
);

export const BrowserIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="M2 8h20" />
    <path d="M6 6h.01M10 6h.01" />
    <path d="m9 12 3 3 3-3" />
  </svg>
);

export const CodeIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="m16 18 6-6-6-6" />
    <path d="m8 6-6 6 6 6" />
  </svg>
);

export const UxIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <rect width="20" height="14" x="2" y="4" rx="2" />
    <path d="M8 22h8" />
    <path d="M12 18v4" />
    <path d="M7 10h.01M10 12h.01M16 10h.01M13 12h.01" />
  </svg>
);

export const GraphicIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <circle cx="12" cy="12" r="3" />
    <circle cx="5" cy="12" r="3" />
    <circle cx="19" cy="12" r="3" />
    <path d="M5 9v6M19 9v6" />
  </svg>
);

export const BadgeIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <circle cx="12" cy="9" r="6" />
    <path d="m9 14-1.5 7L12 18.5 16.5 21 15 14" />
    <path d="M12 6.5l.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2L9.1 8.6l2-.3.9-1.8z" />
  </svg>
);

export const ChartIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M3 3v18h18" />
    <path d="M7 15v3M12 11v7M17 7v11" />
  </svg>
);

export const TrophyIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M6 9a6 6 0 0 0 12 0V4H6z" />
    <path d="M6 5H3v2a4 4 0 0 0 4 4" />
    <path d="M18 5h3v2a4 4 0 0 1-4 4" />
    <path d="M12 15v4" />
    <path d="M8 21h8" />
  </svg>
);

export const ReportIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <path d="M14 2v6h6" />
    <path d="M8 13h8M8 17h5" />
  </svg>
);

export const EmailSendIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="m22 2-7 20-4-9-9-4z" />
    <path d="M22 2 11 13" />
  </svg>
);

