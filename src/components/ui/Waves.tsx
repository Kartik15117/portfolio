// Two families of cubic curves keep the center clear at every screen width.
export function Waves() {
  return (
    <svg
      className="waves"
      viewBox="0 0 1440 560"
      preserveAspectRatio="none"
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id="threads">
          <stop stopColor="#5075ff" />
          <stop offset=".19" stopColor="#719fff" />
          <stop offset=".35" stopColor="#486dff" stopOpacity="0" />
          <stop offset=".65" stopColor="#637eff" stopOpacity="0" />
          <stop offset=".83" stopColor="#759cff" />
          <stop offset="1" stopColor="#5154ff" />
        </linearGradient>
      </defs>
      <g stroke="url(#threads)" strokeWidth=".85">
        {Array.from({ length: 64 }, (_, i) => {
          const t = i / 63;
          return (
            <path
              key={i}
              opacity={0.18 + 0.5 * Math.sin(Math.PI * t)}
              d={`M-50 ${120 + t * 283} C160 ${40 + t * 525 - 85 * Math.sin(Math.PI * t)} 238 ${580 - t * 350} 530 ${245 + t * 35} M910 ${350 - t * 160} C1170 ${370 - t * 480} 1220 ${-30 + t * 625 + 110 * Math.sin(Math.PI * t)} 1490 ${370 - t * 245}`}
            />
          );
        })}
      </g>
    </svg>
  );
}
