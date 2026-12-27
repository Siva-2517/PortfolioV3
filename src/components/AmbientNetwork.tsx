// Place the faint signal paths only in the margins, away from text.
export function AmbientNetwork() {
  return (
    <div className="edge-network" aria-hidden="true">
      {[0, 1].map((side) => (
        <svg key={side} viewBox="0 0 100 530" fill="none">
          <path
            stroke="currentColor"
            d="M0 12 61 78 23 170 88 256 36 364 56 435 0 518M0 124 61 78 88 256 0 285 36 364 0 398 56 435 84 520"
          />
          <path
            className="edge-signal"
            stroke="#b2d7ff"
            strokeWidth="2"
            d="M0 12 61 78 23 170 88 256 36 364 56 435 0 518"
          />
          {[
            [61, 78],
            [23, 170],
            [88, 256],
            [36, 364],
            [56, 435],
          ].map(([cx, cy]) => (
            <circle key={cy} cx={cx} cy={cy} r="3.3" fill="#b09aff" />
          ))}
        </svg>
      ))}
    </div>
  );
}
