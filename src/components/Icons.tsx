const symbols = {
  branch: (
    <>
      <circle cx="6" cy="5" r="2.5" />
      <circle cx="18" cy="7" r="2.5" />
      <circle cx="6" cy="19" r="2.5" />
      <path d="M6 8v8m12-6c0 6-12 1-12 6" />
    </>
  ),
  trace: (
    <>
      <path d="M1 12h5l3-8 5 16 3-8h6" />
      <circle cx="12" cy="12" r="10" opacity=".35" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="9" r="6.5" />
      <path d="m8 15-1 7 5-3 5 3-1-7M10 9l1.5 1.5L14 8" />
    </>
  ),
  education: <path d="M1 9 12 4l11 5-11 5ZM5 11v6q7 5 14 0v-6m3-1v7" />,
  up: <path d="M12 20V4m-7 7 7-7 7 7" />,
  eye: (
    <>
      <path d="M2 12q10-15 20 0-10 15-20 0Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="7" />
      <path d="m16 16 5 5" />
    </>
  ),
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  out: <path d="M5 19 19 5M6 5h13v13" />,
  down: <path d="M12 4v16m-7-7 7 7 7-7" />,
  download: <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  menu: <path d="M3 7h18M3 17h18" />,
  close: <path d="m5 5 14 14M19 5 5 19" />,
  pause: <path d="M8 5v14M16 5v14" strokeWidth="3" />,
  play: <path d="M7 4v16l13-8z" fill="currentColor" />,
  github: (
    <path
      stroke="none"
      fill="currentColor"
      d="M12 .8a11.4 11.4 0 0 0-3.6 22.2c.57.1.78-.25.78-.55v-2.13c-3.17.69-3.84-1.35-3.84-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.07-.7.07-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.25 3.34.96.1-.74.4-1.25.73-1.53-2.53-.29-5.2-1.27-5.2-5.64 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.14 1.17a10.8 10.8 0 0 1 5.72 0c2.18-1.48 3.14-1.17 3.14-1.17.62 1.57.23 2.73.11 3.02.74.8 1.18 1.82 1.18 3.07 0 4.38-2.67 5.34-5.22 5.63.41.36.78 1.06.78 2.14v3.17c0 .31.21.66.79.55A11.4 11.4 0 0 0 12 .8Z"
    />
  ),
  linkedin: (
    <path
      fill="currentColor"
      stroke="none"
      fillRule="evenodd"
      d="M4 1.3h16A2.7 2.7 0 0 1 22.7 4v16a2.7 2.7 0 0 1-2.7 2.7H4A2.7 2.7 0 0 1 1.3 20V4A2.7 2.7 0 0 1 4 1.3ZM5 9h3v10H5zm1.5-5a1.8 1.8 0 1 0 0 3.6A1.8 1.8 0 1 0 6.5 4ZM10 9h3v1.4c.5-.9 1.6-1.7 3.1-1.7 3.1 0 3.6 2 3.6 4.7V19h-3.1v-5c0-1.4-.2-2.5-1.7-2.5S13 12.6 13 14v5h-3z"
    />
  ),
  leetcode: (
    <path
      strokeWidth="2.5"
      d="m15.5 2-10 10a4 4 0 0 0 0 5.6l3.3 3.2a4.3 4.3 0 0 0 6 0l2.9-2.7M8 9.5l1.4-1.3a4.3 4.3 0 0 1 6 0l2.8 2.7M11.5 14.5H21"
    />
  ),
};
export function Icon({ name, size = 19 }: { name: keyof typeof symbols; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {symbols[name]}
    </svg>
  );
}
