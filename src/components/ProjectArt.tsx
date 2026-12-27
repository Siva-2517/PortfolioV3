// Compact line illustrations for the projects outside the featured set.
function ArchiveArt({ slug }: { slug: string }) {
  switch (slug) {
    case "nulaware":
      return (
        <>
          {[52, 88, 64, 118, 80].map((height, i) => (
            <rect
              key={i}
              x={25 + i * 32}
              y={163 - height}
              width="19"
              height={height}
              rx="5"
              fill="currentColor"
              fillOpacity={0.1 + i * 0.05}
            />
          ))}
          <path d="m24 91 39-52 36 21 51-44 28 23" stroke="#daeaff" />
        </>
      );
    case "support-agent":
      return (
        <>
          <path d="M49 117h-9a18 18 0 0 1-18-18V48a18 18 0 0 1 18-18h88a18 18 0 0 1 18 18v16M49 117v21l20-21" />
          <path d="M51 60h50m-50 21h17" />
          <path
            d="M96 77h67q15 0 15 15v45q0 15-15 15h-4v22l-26-22H96q-15 0-15-15V92q0-15 15-15Z"
            fill="currentColor"
            fillOpacity=".14"
          />
          <path d="M109 115h1m18 0h1m18 0h1" strokeWidth="8" stroke="#daeaff" />
        </>
      );
    case "rag-assistant":
      return (
        <>
          {[30, 53, 76].map((y) => (
            <path key={y} d={`M${y} ${y + 16}v-24h85l20 20v10`} />
          ))}
          <rect x="76" y="76" width="100" height="104" rx="12" fill="currentColor" fillOpacity=".15" />
          <path d="M96 104h58m-58 22h33m-33 22h44M18 80v47h39m-16-15 16 15-16 15" stroke="#daeaff" />
        </>
      );
    case "form-assistant":
      return (
        <>
          <path d="M44 58V27h31m50 0h31v31M44 142v31h31m50 0h31v-31M72 60h55M72 81h37M72 125h55m-55 19h28" />
          <path d="M20 103h160" strokeWidth="14" opacity=".22" />
          <path d="M20 103h160" stroke="#ebdeff" />
        </>
      );
    case "snaplink":
      return (
        <>
          <path d="M116 109a34 34 0 0 0-52-6l-29 29a28 28 0 0 0 40 40l17-17" strokeWidth="13" />
          <path
            d="M84 91a34 34 0 0 0 52 6l29-29a28 28 0 0 0-40-40l-17 17"
            stroke="#c1ddff"
            strokeWidth="13"
          />
          <path d="M49 52 32 35m103 103 19 19M68 41V19m63 145v19" />
        </>
      );
    case "gesture-cursor":
      return (
        <>
          <path
            d="m55 144-25-43q-6-21 16-13l19 20V41q8-22 20 0v43-61q10-16 20 0v57-47q11-16 20 0v59-33q10-14 19 0v49q0 30-20 51l-3 16H78l-5-15Z"
            fill="currentColor"
            fillOpacity=".1"
          />
          <path d="m65 108 40 32 20-48M85 84l20 56V80" opacity=".6" />
          {[
            [65, 108],
            [85, 84],
            [105, 80],
            [125, 92],
            [105, 140],
          ].map(([x, y]) => (
            <circle key={y} cx={x} cy={y} r="5" fill="white" />
          ))}
          <path d="m141 114 44 31-19 2-7 18Z" fill="#c7d9ff" stroke="#c7d9ff" />
        </>
      );
    case "parking-system":
      return (
        <>
          <path d="M20 20v57h160V20M20 180v-57h160v57M74 20v57m52-57v57M74 180v-57m52 57v-57" />
          {[
            [32, 23],
            [85, 23],
            [137, 23],
            [85, 135],
            [137, 135],
          ].map(([x, y]) => (
            <rect
              key={x + "-" + y}
              x={x}
              y={y}
              rx="7"
              width="30"
              height="42"
              fill="currentColor"
              fillOpacity=".25"
            />
          ))}
          <path d="M174 100H47v47m-13-13 13 13 13-13" stroke="#daeaff" />
        </>
      );
    default:
      return null;
  }
}

// Abstract editorial illustrations. The interactive case studies carry the actual architecture.
export function ProjectArt({ slug }: { slug: string }) {
  if (!["agentlens", "chronicle", "college-sphere"].includes(slug)) {
    return (
      <svg
        className={"project-art art-" + slug}
        viewBox="0 0 200 200"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ArchiveArt slug={slug} />
      </svg>
    );
  }
  const main = slug === "agentlens";
  const id = "beam-" + slug;
  const glow = "url(#" + id + ")";
  const paths = [
    "M-30 62H116C174 62 168 151 234 151H285",
    "M-30 151H285",
    "M-30 245H106C170 245 169 151 234 151H285",
    "M315 151H390C457 151 436 56 510 56H630",
    "M315 151H642",
    "M315 151H390C450 151 456 245 514 245H630",
  ];
  const nodes = [
    [70, 62],
    [120, 151],
    [82, 245],
    [205, 145],
    [500, 57],
    [515, 151],
    [525, 245],
  ];
  return (
    <svg
      className={"project-art art-" + slug}
      viewBox={main ? "0 0 600 300" : "0 0 200 200"}
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id={id} x1="0%" y1="100%" x2="80%" y2="0%">
          <stop stopColor="currentColor" stopOpacity=".2" />
          <stop offset=".55" stopColor="currentColor" />
          <stop offset="1" stopColor="#eeeaff" />
        </linearGradient>
      </defs>
      {main ? (
        <>
          {paths.map((d, i) => (
            <g key={i}>
              <path
                d={d}
                stroke="currentColor"
                strokeWidth="7"
                opacity=".24"
                style={{ filter: "blur(5px)" }}
              />
              <path d={d} stroke="currentColor" strokeWidth="1.6" opacity=".87" />
            </g>
          ))}
          {nodes.map(([x, y], i) => (
            <g key={i} transform={"translate(" + x + " " + y + ")"}>
              <circle r="9" fill="#221440" stroke="currentColor" />
              <circle r="4" fill="#e3d7ff" />
            </g>
          ))}
          {[115, 91, 72, 59].map((r, i) => (
            <circle
              key={r}
              cx="300"
              cy="151"
              r={r}
              fill={i === 3 ? "#201435" : "none"}
              stroke={glow}
              opacity={(i + 1) / 4}
              strokeWidth={i === 3 ? 2 : 1}
            />
          ))}
          <g transform="translate(300 151)" stroke={glow} strokeWidth="6" strokeLinecap="round">
            <circle cx="-5" cy="-5" r="23" />
            <path d="m13 13 17 17M-19-4h8l5-10 6 18 4-8h6" strokeWidth="4" />
          </g>
        </>
      ) : slug === "chronicle" ? (
        <>
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              transform={"translate(" + i * 18 + " 0)"}
              d="M52 220V148Q52 126 73 114L111 92Q132 80 132 60V-10"
              stroke={glow}
              strokeWidth="2"
              opacity={1 - i * 0.37}
            />
          ))}
          <path d="M52 170V0M132 92v140" stroke={glow} strokeWidth="2" />
          {[
            [52, 48],
            [52, 148],
            [132, 60],
            [132, 144],
            [91, 104],
          ].map(([x, y]) => (
            <g key={y}>
              <circle cx={x} cy={y} r="12" stroke={glow} strokeWidth="2" fill="#131e38" />
              <circle cx={x} cy={y} r="5" fill="#a2d6ff" />
            </g>
          ))}
        </>
      ) : (
        <>
          {[3, 2, 1, 0].map((i) => (
            <g key={i} transform={"translate(97 " + (62 + i * 24) + ")"}>
              <path d="M-82 0V10L0 56 82 10V0" fill="#211840" stroke="currentColor" />
              <path d="M-82 0 0-46 82 0 0 46Z" fill="#2c2156" stroke={glow} strokeWidth="1.6" />
              <path d="M-82 0 0 46 82 0" stroke={glow} strokeWidth="2" />
            </g>
          ))}
          <g stroke={glow} strokeWidth="2">
            <path d="M55 64 97 40 139 64 97 88zM76 76l42-24M76 52l42 24" />
          </g>
        </>
      )}
    </svg>
  );
}
