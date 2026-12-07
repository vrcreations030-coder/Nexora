type Props = { size?: number; compact?: boolean };

/** Compact metallic ribbon-N mark with layered crimson and chrome folds. */
export default function Brand3D({ size = 46, compact = false }: Props) {
  return (
    <span
      className={compact ? "brand3d brand3d-compact nx-ribbon-logo" : "brand3d nx-ribbon-logo"}
      style={{ width: size, height: size }}
      role="img"
      aria-label="NEXORA metallic crimson and chrome ribbon N logo"
    >
      <svg className="nx-ribbon-mark" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="nx-red-ribbon" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff7474"/><stop offset=".28" stopColor="#dc2626"/><stop offset=".62" stopColor="#8e1021"/><stop offset="1" stopColor="#f04444"/>
          </linearGradient>
          <linearGradient id="nx-chrome-ribbon" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff"/><stop offset=".2" stopColor="#aeb7c2"/><stop offset=".48" stopColor="#f8fafc"/><stop offset=".72" stopColor="#68717d"/><stop offset="1" stopColor="#e8edf2"/>
          </linearGradient>
          <linearGradient id="nx-arrow-metal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff"/><stop offset=".5" stopColor="#aeb8c4"/><stop offset="1" stopColor="#59616c"/>
          </linearGradient>
          <filter id="nx-ribbon-shadow" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur stdDeviation="2.2"/></filter>
        </defs>
        <path d="M18 82 L18 18 Q18 12 24 16 L76 77 L76 18" fill="none" stroke="#28070d" strokeWidth="17" strokeLinecap="square" strokeLinejoin="bevel" opacity=".3" filter="url(#nx-ribbon-shadow)" transform="translate(2 4)"/>
        <path d="M18 82 L18 18 Q18 12 24 16 L76 77 L76 18" fill="none" stroke="url(#nx-red-ribbon)" strokeWidth="16" strokeLinecap="square" strokeLinejoin="bevel"/>
        <path d="M25 18 L76 78 L76 18" fill="none" stroke="url(#nx-chrome-ribbon)" strokeWidth="7" strokeLinecap="square" strokeLinejoin="bevel"/>
        <path d="M39 40 L60 47 L45 59 Z" fill="#250b11" opacity=".95"/>
        <path d="M37 37 L66 48 L46 61 Z" fill="url(#nx-arrow-metal)" stroke="#f8fafc" strokeWidth="1"/>
        <path d="M18 18 L18 82" stroke="#ff9b9b" strokeWidth="1.4" opacity=".9"/>
        <path d="M76 18 L76 77" stroke="#fff" strokeWidth="1.2" opacity=".65"/>
      </svg>
    </span>
  );
}
