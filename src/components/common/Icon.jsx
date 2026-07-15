const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  viewBox: '0 0 24 24',
};

const resolveClass = (c) =>
  typeof c === 'string' ? c : c?.className || 'w-6 h-6';

const wrap = (children, c) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={resolveClass(c)} {...base}>
    {children}
  </svg>
);

export const Icon = {
  academic: (c) =>
    wrap(
      <>
        <path d="M3 9.5 12 4l9 5.5-9 5.5-9-5.5Z" />
        <path d="M7 11.5V16c0 1 2.5 2.5 5 2.5s5-1.5 5-2.5v-4.5" />
        <path d="M21 9.5V15" />
      </>,
      c,
    ),
  lab: (c) =>
    wrap(
      <>
        <path d="M9 3h6M10 3v6.5L5.5 17a2 2 0 0 0 1.8 3h9.4a2 2 0 0 0 1.8-3L14 9.5V3" />
        <path d="M7 14h10" />
      </>,
      c,
    ),
  sports: (c) =>
    wrap(
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a9 9 0 0 0 0 18M3 12h18" />
      </>,
      c,
    ),
  art: (c) =>
    wrap(
      <>
        <path d="M12 3a9 9 0 1 0 0 18c1 0 1.5-.8 1.5-1.8 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.8 1.8-1.8H16a5 5 0 0 0 5-5c0-3.9-4-7-9-7Z" />
        <circle cx="7.5" cy="10.5" r="1" fill="currentColor" stroke="none" />
        <circle cx="12" cy="7.5" r="1" fill="currentColor" stroke="none" />
        <circle cx="16.5" cy="10.5" r="1" fill="currentColor" stroke="none" />
      </>,
      c,
    ),
  safety: (c) =>
    wrap(
      <>
        <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </>,
      c,
    ),
  global: (c) =>
    wrap(
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18" />
      </>,
      c,
    ),
  book: (c) =>
    wrap(
      <>
        <path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2V5Z" />
        <path d="M18 3v16" />
      </>,
      c,
    ),
  cafe: (c) =>
    wrap(
      <>
        <path d="M5 8h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V8Z" />
        <path d="M16 9h2.5a2.5 2.5 0 0 1 0 5H16M7 5c0-1 .5-1.5.5-2.5M11 5c0-1 .5-1.5.5-2.5" />
      </>,
      c,
    ),
  transport: (c) =>
    wrap(
      <>
        <path d="M4 7a1 1 0 0 1 1-1h11l4 4v6a1 1 0 0 1-1 1h-1" />
        <path d="M4 7v10a1 1 0 0 0 1 1h1" />
        <circle cx="8" cy="18" r="1.6" />
        <circle cx="17" cy="18" r="1.6" />
        <path d="M4 11h16" />
      </>,
      c,
    ),
  medical: (c) =>
    wrap(
      <>
        <rect x="4" y="6" width="16" height="14" rx="2" />
        <path d="M12 10v6M9 13h6" />
      </>,
      c,
    ),
  auditorium: (c) =>
    wrap(
      <>
        <path d="M4 6h16M4 6v12a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V6M8 6V4h8v2" />
        <path d="M10 11h4" />
      </>,
      c,
    ),
  trophy: (c) =>
    wrap(
      <>
        <path d="M8 4h8v4a4 4 0 0 1-8 0V4Z" />
        <path d="M8 5H5v2a3 3 0 0 0 3 3M16 5h3v2a3 3 0 0 1-3 3M10 12v4M14 12v4M8 20h8M10 16h4" />
      </>,
      c,
    ),
  star: (c) =>
    wrap(
      <path d="m12 3 2.7 5.5 6 .9-4.3 4.2 1 6L12 16.8 6.6 19.6l1-6L3.3 9.4l6-.9L12 3Z" />,
      c,
    ),
  medal: (c) =>
    wrap(
      <>
        <circle cx="12" cy="14" r="6" />
        <path d="M9 8 6 3h12l-3 5M12 11.5 13 13.5 15 13.7l-1.5 1.4.4 2L12 16l-1.9 1.1.4-2L9 13.7l2-.2 1-2Z" />
      </>,
      c,
    ),
  robot: (c) =>
    wrap(
      <>
        <rect x="6" y="8" width="12" height="9" rx="2" />
        <path d="M12 4v4M9 13h.01M15 13h.01M3 12v3M21 12v3" />
        <circle cx="12" cy="3.5" r="1" />
      </>,
      c,
    ),
  leaf: (c) =>
    wrap(
      <>
        <path d="M4 20C4 11 11 4 20 4c0 9-7 16-16 16Z" />
        <path d="M4 20 14 10" />
      </>,
      c,
    ),
  mic: (c) =>
    wrap(
      <>
        <rect x="9" y="3" width="6" height="11" rx="3" />
        <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
      </>,
      c,
    ),
  sun: (c) =>
    wrap(
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>,
      c,
    ),
  moon: (c) => wrap(<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />, c),
  arrowUp: (c) => wrap(<path d="M12 19V5M5 12l7-7 7 7" />, c),
  arrowRight: (c) => wrap(<path d="M5 12h14M13 5l7 7-7 7" />, c),
  chevronDown: (c) => wrap(<path d="m6 9 6 6 6-6" />, c),
  chevronRight: (c) => wrap(<path d="m9 6 6 6-6 6" />, c),
  menu: (c) => wrap(<path d="M4 7h16M4 12h16M4 17h16" />, c),
  close: (c) => wrap(<path d="M6 6l12 12M18 6 6 18" />, c),
  phone: (c) =>
    wrap(
      <path d="M5 4h3l2 5-2 1.5a11 11 0 0 0 5 5L15 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
      c,
    ),
  mail: (c) =>
    wrap(
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>,
      c,
    ),
  location: (c) =>
    wrap(
      <>
        <path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z" />
        <circle cx="12" cy="9" r="2.5" />
      </>,
      c,
    ),
  clock: (c) =>
    wrap(
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>,
      c,
    ),
  calendar: (c) =>
    wrap(
      <>
        <rect x="4" y="5" width="16" height="16" rx="2" />
        <path d="M4 9h16M8 3v4M16 3v4" />
      </>,
      c,
    ),
  quote: (c) =>
    wrap(
      <path
        d="M7 7h4v4c0 3-2 5-4 5V9H5V7Zm8 0h4v4c0 3-2 5-4 5V9h-2V7Z"
        fill="currentColor"
        stroke="none"
      />,
      c,
    ),
  check: (c) => wrap(<path d="m5 12 5 5 9-9" />, c),
  plus: (c) => wrap(<path d="M12 5v14M5 12h14" />, c),
  minus: (c) => wrap(<path d="M5 12h14" />, c),
  facebook: (c) =>
    wrap(
      <path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2V3Z" />,
      c,
    ),
  instagram: (c) =>
    wrap(
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </>,
      c,
    ),
  youtube: (c) =>
    wrap(
      <>
        <rect x="3" y="6" width="18" height="12" rx="3" />
        <path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none" />
      </>,
      c,
    ),
  linkedin: (c) =>
    wrap(
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 17v-7" />
      </>,
      c,
    ),
  graduation: (c) =>
    wrap(
      <>
        <path d="M3 9 12 5l9 4-9 4-9-4Z" />
        <path d="M7 11v4c0 1.5 2.5 2.5 5 2.5s5-1 5-2.5v-4" />
      </>,
      c,
    ),
  users: (c) =>
    wrap(
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 8a3 3 0 0 1 0 6M21 20c0-2.5-1.5-4.5-3.5-5.5" />
      </>,
      c,
    ),
  bulb: (c) =>
    wrap(
      <>
        <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.3 1 2.5h6c0-1.2.3-1.8 1-2.5A6 6 0 0 0 12 3Z" />
      </>,
      c,
    ),
  rocket: (c) =>
    wrap(
      <>
        <path d="M5 15c-1 2-1 5-1 5s3 0 5-1M9 11a8 8 0 0 1 8-8c1 5-3 9-8 9l-2-2 2-2Z" />
        <circle cx="14.5" cy="9.5" r="1.5" />
      </>,
      c,
    ),
  heart: (c) =>
    wrap(
      <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z" />,
      c,
    ),
  send: (c) =>
    wrap(<path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />, c),
  sparkles: (c) =>
    wrap(
      <>
        <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
        <path d="m6 6 2 2M16 16l2 2M18 6l-2 2M8 16l-2 2" />
      </>,
      c,
    ),
};

export default Icon;
