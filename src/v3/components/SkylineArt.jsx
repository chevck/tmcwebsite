// Decorative line-art skyline for the Event card — campus towers, a bell
// spire and tree line beneath a bright late-morning sun. (Previously a
// night skyline with a moon, which read as a confusing "night sun" and
// contradicted the event's actual 11AM start time.)
export default function SkylineArt({ className = '' }) {
  return (
    <svg viewBox="0 0 420 260" className={className} preserveAspectRatio="xMidYMax slice">
      <defs>
        <radialGradient id="v3-sun-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff3df" />
          <stop offset="45%" stopColor="#f2b263" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#f2b263" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="v3-skyline-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(63,38,20,0.55)" />
          <stop offset="100%" stopColor="rgba(63,38,20,0.75)" />
        </linearGradient>
      </defs>

      <circle cx="332" cy="58" r="72" fill="url(#v3-sun-grad)" />
      <circle cx="332" cy="58" r="22" fill="#fff8ea" stroke="#e07f2f" strokeWidth="1.6" opacity="0.95" />

      {/* sunburst rays */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 45 * Math.PI) / 180
        const inner = 32
        const outer = 44
        const x1 = 332 + Math.cos(angle) * inner
        const y1 = 58 + Math.sin(angle) * inner
        const x2 = 332 + Math.cos(angle) * outer
        const y2 = 58 + Math.sin(angle) * outer
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#e07f2f"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.8"
          />
        )
      })}

      {/* soft drifting clouds */}
      <g opacity="0.8" fill="#fffaf0">
        <ellipse cx="72" cy="46" rx="34" ry="9" />
        <ellipse cx="98" cy="40" rx="22" ry="7" />
        <ellipse cx="200" cy="82" rx="26" ry="7" />
        <ellipse cx="222" cy="78" rx="16" ry="5.5" />
      </g>

      <path
        d="M0 210 L0 190 L18 190 L18 170 L34 170 L34 195 L50 195 L50 150 L58 150 L58 130 L66 130 L66 150 L74 150 L74 195 L98 195 L98 205 L120 205 L120 160 L138 160 L138 145 L150 145 L150 128 L162 128 L162 145 L174 145 L174 160 L192 160 L192 205 L214 205 L214 175 L230 175 L230 150 L246 150 L246 120 L256 120 L256 96 L262 96 L262 120 L272 120 L272 150 L288 150 L288 175 L304 175 L304 205 L420 205 L420 260 L0 260 Z"
        fill="url(#v3-skyline-grad)"
      />
      <path d="M150 128 L150 108 M144 114 L156 114" stroke="rgba(63,38,20,0.6)" strokeWidth="1.4" strokeLinecap="round" />

      <line x1="0" y1="210" x2="420" y2="210" stroke="rgba(63,38,20,0.3)" strokeWidth="1" />
    </svg>
  )
}
