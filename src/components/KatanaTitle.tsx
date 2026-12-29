'use client';

type KatanaTitleProps = {
  greetingColor?: string | null;
  displayName: string;
};

export default function KatanaTitle({ greetingColor, displayName }: KatanaTitleProps) {
  const upperName = displayName.toUpperCase();
  const largeFontSize =
    upperName.length > 14 ? 26 : upperName.length > 10 ? 32 : upperName.length > 7 ? 38 : 44;

  return (
    <h1 className="flex flex-col items-start gap-2.5 select-none" aria-label={`Hi, I'm ${displayName}`}>
      {/* Small Wakizashi Sword for "HI, I'M" */}
      <svg
        viewBox="0 0 320 56"
        className="h-11 w-full max-w-[270px] overflow-visible drop-shadow-[0_6px_18px_rgba(0,0,0,0.65)] sm:h-12 sm:max-w-[300px]"
        role="img"
        aria-label="Hi, I'm"
      >
        <defs>
          <linearGradient id="small-hilt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9f1239" />
            <stop offset="50%" stopColor="#be123c" />
            <stop offset="100%" stopColor="#4c0519" />
          </linearGradient>
          <linearGradient id="small-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="50%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
          <linearGradient id="small-blade-top" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="55%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
          <linearGradient id="small-blade-bottom" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <filter id="small-glow" x="-10%" y="-40%" width="120%" height="180%">
            <feDropShadow dx="0" dy="0" stdDeviation="2.5" floodColor="#f472b6" floodOpacity="0.55" />
          </filter>
        </defs>

        {/* Pommel cap (Kashira) */}
        <rect x="6" y="20" width="8" height="16" rx="2.5" fill="url(#small-gold)" />

        {/* Crimson Tsuka Hilt */}
        <rect x="13" y="21" width="56" height="14" rx="2" fill="url(#small-hilt)" />
        {/* Diamond wrap pattern */}
        <path
          d="M17 21 L25 35 M29 21 L37 35 M41 21 L49 35 M53 21 L61 35 M25 21 L17 35 M37 21 L29 35 M49 21 L41 35 M61 21 L53 35"
          stroke="#270611"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Tsuba Guard */}
        <ellipse cx="73" cy="28" rx="4.5" ry="18" fill="url(#small-gold)" stroke="#451a03" strokeWidth="1" />
        <ellipse cx="73" cy="28" rx="2" ry="12" fill="none" stroke="#fef3c7" strokeWidth="0.7" opacity="0.6" />

        {/* Habaki Collar */}
        <rect x="77" y="17.5" width="14" height="21" rx="1" fill="url(#small-gold)" stroke="#78350f" strokeWidth="0.8" />

        {/* Blade glow edge */}
        <path
          d="M91 16.5 L286 16.5 L312 27.5"
          fill="none"
          stroke="#f9a8d4"
          strokeWidth="1.6"
          filter="url(#small-glow)"
        />

        {/* Polished Steel Blade (Upper bevel + Lower bevel) */}
        <path
          d="M91 16.5 L286 16.5 L312 27.5 L289 29 L91 29 Z"
          fill="url(#small-blade-top)"
        />
        <path
          d="M91 29 L289 29 L312 27.5 L286 39.5 L91 39.5 Z"
          fill="url(#small-blade-bottom)"
        />
        {/* Shinogi ridge highlight */}
        <line x1="91" y1="29" x2="294" y2="28.5" stroke="#ffffff" strokeWidth="0.9" opacity="0.65" />

        {/* Engraved "HI, I'M" inside blade */}
        <text
          x="185"
          y="33"
          textAnchor="middle"
          fontFamily="var(--font-outfit), Outfit, sans-serif"
          fontWeight="800"
          fontSize="14.5"
          letterSpacing="3.5"
          fill={greetingColor && greetingColor !== 'inherit' ? '#1e1b2e' : '#0f172a'}
          stroke="#ffffff"
          strokeWidth="0.4"
          paintOrder="stroke"
        >
          HI, I&apos;M
        </text>
      </svg>

      {/* Large Katana Sword for Display Name ("KARTHIK") */}
      <svg
        viewBox="0 0 680 124"
        className="h-auto w-full max-w-[600px] overflow-visible drop-shadow-[0_12px_28px_rgba(0,0,0,0.75)]"
        role="img"
        aria-label={displayName}
      >
        <defs>
          <linearGradient id="large-hilt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#be123c" />
            <stop offset="45%" stopColor="#9f1239" />
            <stop offset="100%" stopColor="#3f0616" />
          </linearGradient>
          <linearGradient id="large-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="45%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
          <linearGradient id="large-blade-top" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="45%" stopColor="#e2e8f0" />
            <stop offset="85%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
          <linearGradient id="large-blade-bottom" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="60%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <linearGradient id="large-name-fill" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="50%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#090d16" />
          </linearGradient>
          <filter id="large-edge-glow" x="-10%" y="-40%" width="120%" height="180%">
            <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="var(--primary-color, #00d5ff)" floodOpacity="0.7" />
          </filter>
        </defs>

        {/* Pommel cap (Kashira) */}
        <rect x="6" y="45" width="15" height="34" rx="4" fill="url(#large-gold)" stroke="#451a03" strokeWidth="1.2" />

        {/* Samegawa / Hilt Core + Crimson Ito Wrap */}
        <rect x="20" y="47" width="122" height="30" rx="3" fill="#e7d7c1" />
        <rect x="20" y="47" width="122" height="30" rx="3" fill="url(#large-hilt)" opacity="0.92" />
        {/* Criss-cross diamond Ito wrap */}
        <path
          d="M28 47 L44 77 M50 47 L66 77 M72 47 L88 77 M94 47 L110 77 M116 47 L132 77
             M44 47 L28 77 M66 47 L50 77 M88 47 L72 77 M110 47 L94 77 M132 47 L116 77"
          stroke="#270611"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        {/* Diamond samegawa knots */}
        {[36, 58, 80, 102, 124].map((cx) => (
          <polygon
            key={cx}
            points={`${cx},56 ${cx + 5},62 ${cx},68 ${cx - 5},62`}
            fill="#f5ebe0"
            opacity="0.72"
          />
        ))}

        {/* Ornate Golden Tsuba Guard */}
        <ellipse cx="149" cy="62" rx="9" ry="42" fill="url(#large-gold)" stroke="#451a03" strokeWidth="1.5" />
        <ellipse cx="149" cy="62" rx="4.5" ry="30" fill="none" stroke="#fef3c7" strokeWidth="1" opacity="0.65" />

        {/* Golden Habaki Blade Collar */}
        <rect x="157" y="36" width="28" height="52" rx="2" fill="url(#large-gold)" stroke="#78350f" strokeWidth="1.2" />
        <line x1="164" y1="38" x2="164" y2="86" stroke="#fef3c7" strokeWidth="1" opacity="0.45" />
        <line x1="178" y1="38" x2="178" y2="86" stroke="#78350f" strokeWidth="1.2" opacity="0.6" />

        {/* Glowing Anime Katana Edge Aura */}
        <path
          d="M185 33 Q400 31 605 33 L666 56"
          fill="none"
          stroke="var(--primary-color, #00d5ff)"
          strokeWidth="2.6"
          filter="url(#large-edge-glow)"
        />

        {/* Polished Steel Blade (Upper half + Lower bevel + Kissaki tip) */}
        <path
          d="M185 33 Q400 31 605 33 L666 56 L612 63 Q400 61 185 62 Z"
          fill="url(#large-blade-top)"
        />
        <path
          d="M185 62 Q400 61 612 63 L666 56 L608 89 Q400 90 185 91 Z"
          fill="url(#large-blade-bottom)"
        />

        {/* Shinogi crisp center ridge + Yokote tip line */}
        <path
          d="M185 62 Q400 61 612 63"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.4"
          opacity="0.7"
        />
        <line x1="605" y1="33" x2="612" y2="63" stroke="#ffffff" strokeWidth="1.1" opacity="0.6" />

        {/* Engraved Name Forged Along the Blade */}
        <text
          x="396"
          y="75"
          textAnchor="middle"
          fontFamily="var(--font-outfit), Outfit, sans-serif"
          fontWeight="900"
          fontSize={largeFontSize}
          letterSpacing="5"
          fill="url(#large-name-fill)"
          stroke="#f8fafc"
          strokeWidth="0.9"
          paintOrder="stroke"
        >
          {upperName}
        </text>
      </svg>
    </h1>
  );
}
