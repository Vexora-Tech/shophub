// Small inline SVG icon set (stroke style, inherits currentColor).
const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

export function BagIcon({ size = 20 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M5.5 8h13l-1.1 11a2 2 0 0 1-2 1.8H8.6a2 2 0 0 1-2-1.8L5.5 8Z" />
      <path d="M9 10.5V6.5a3 3 0 0 1 6 0v4" />
    </svg>
  );
}

export function SearchIcon({ size = 18 }) {
  return (
    <svg {...base} width={size} height={size}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.8-3.8" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 18 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M4 12h15M13 5.5 19.5 12 13 18.5" />
    </svg>
  );
}

export function PlusIcon({ size = 16 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function MinusIcon({ size = 16 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M5 12h14" />
    </svg>
  );
}

export function CloseIcon({ size = 20 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function CheckIcon({ size = 16 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

export function TrashIcon({ size = 17 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M4 7h16M9.5 7V4.8A.8.8 0 0 1 10.3 4h3.4a.8.8 0 0 1 .8.8V7M6.5 7l.9 12.2A2 2 0 0 0 9.4 21h5.2a2 2 0 0 0 2-1.8L17.5 7" />
    </svg>
  );
}

export function EyeIcon({ size = 18 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function CartIcon({ size = 18 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M3 4h2.2l2.3 11.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.6L21 8H6" />
      <circle cx="10" cy="20.4" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="17.5" cy="20.4" r="1.3" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LockIcon({ size = 18 }) {
  return (
    <svg {...base} width={size} height={size}>
      <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
    </svg>
  );
}

export function SparkIcon({ size = 18 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
    </svg>
  );
}
