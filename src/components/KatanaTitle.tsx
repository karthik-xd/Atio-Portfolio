'use client';

type KatanaTitleProps = {
  greetingColor?: string | null;
  displayName: string;
};

export default function KatanaTitle({ greetingColor, displayName }: KatanaTitleProps) {
  const upperName = displayName.toUpperCase();
  const nameFontSize =
    upperName.length > 14 ? 30 : upperName.length > 10 ? 36 : upperName.length > 7 ? 42 : 48;

  return (
    <h1 className="flex flex-col items-start gap-1 select-none" aria-label={`Hi, I'm ${displayName}`}>
      {/* Small Slender Anime Katana + "HI, I'M" */}
      <svg
        viewBox="0 0 360 68"
        className="h-auto w-full max-w-[300px] overflow-visible drop-shadow-[0_6px_18px_rgba(0,0,0,0.85)] sm:max-w-[330px]"
        role="img"
        aria-label="Hi, I'm"
      >
        <defs>
          <linearGradient id="small-flame-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="55%" stopColor="#f472b6" />
            <stop offset="100%" stopColor="#fbcfe8" />
          </linearGradient>
          <filter id="small-neon" x="-20%" y="-60%" width="140%" height="220%">
            <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#f472b6" floodOpacity="0.8" />
          </filter>
        </defs>

        {/* "HI, I'M" crisp anime lettering above the slender blade */}
        <text
          x="128"
          y="33"
          fontFamily="var(--font-outfit), Outfit, sans-serif"
          fontWeight="800"
          fontSize="16"
          letterSpacing="5"
          fill={greetingColor && greetingColor !== 'inherit' ? greetingColor : '#fec87c'}
        >
          HI, I&apos;M
        </text>

        {/* Subtle flowing sakura/flame wisps behind small blade */}
        <path
          d="M 122 44 Q 165 36 205 43 T 285 37 Q 315 33 340 24"
          fill="none"
          stroke="url(#small-flame-grad)"
          strokeWidth="1.6"
          opacity="0.5"
        />

        {/* Kashira cap */}
        <rect x="12" y="42.5" width="7" height="10" rx="1.2" fill="#090b12" stroke="#f9a8d4" strokeWidth="1.2" />

        {/* Slender Tsuka Handle (dark with pink/gold diamond cutouts like Pic 2) */}
        <path d="M 19 43 L 94 45.5 L 94 54.5 L 19 52 Z" fill="#090b12" stroke="#f9a8d4" strokeWidth="1.2" />
        {[28, 39, 50, 61, 72, 83].map((cx, i) => {
          const cy = 47.6 + i * 0.42;
          return (
            <polygon
              key={cx}
              points={`${cx},${cy - 2.6} ${cx + 3.6},${cy} ${cx},${cy + 2.6} ${cx - 3.6},${cy}`}
              fill="#f472b6"
              opacity="0.9"
            />
          );
        })}

        {/* Thin Flat Anime Tsuba Guard */}
        <rect x="94" y="36" width="4.2" height="28" rx="1.4" fill="#090b12" stroke="#fbcfe8" strokeWidth="1.2" />

        {/* Habaki Collar */}
        <rect x="98.2" y="44.8" width="11" height="10.4" fill="#090b12" stroke="#f9a8d4" strokeWidth="1.1" />

        {/* Razor-Slender Curved Blade (Dark obsidian core + glowing wavy Hamon edge) */}
        <path
          d="M 109 45 Q 225 53 344 29 L 328 36 Q 224 58 109 50.5 Z"
          fill="#0b0e17"
          stroke="#fbcfe8"
          strokeWidth="1.1"
        />
        <path
          d="M 109 50.5 Q 224 58 328 36 L 344 29 Q 335 37 325 40 Q 222 62 109 55 Z"
          fill="url(#small-flame-grad)"
          filter="url(#small-neon)"
        />
        {/* Wavy Gunome Hamon Line */}
        <path
          d="M 113 50 Q 125 47 137 51 T 161 52 T 185 52 T 209 51 T 233 49 T 257 46 T 281 42 T 305 37 T 326 34"
          fill="none"
          stroke="#090b12"
          strokeWidth="1.2"
        />
      </svg>

      {/* Large Slender Anime Katana + Display Name ("KARTHIK") */}
      <svg
        viewBox="0 0 740 128"
        className="h-auto w-full max-w-[660px] overflow-visible drop-shadow-[0_12px_28px_rgba(0,0,0,0.85)]"
        role="img"
        aria-label={displayName}
      >
        <defs>
          <linearGradient id="anime-name-text" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#a5f3fc" />
            <stop offset="100%" stopColor="#f472b6" />
          </linearGradient>
          <linearGradient id="anime-blade-edge" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--primary-color, #00d5ff)" />
            <stop offset="65%" stopColor="#f472b6" />
            <stop offset="100%" stopColor="#fb7185" />
          </linearGradient>
          <linearGradient id="anime-flame-wisp" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fb7185" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#f97316" stopOpacity="0.7" />
            <stop offset="100%" stopColor="var(--primary-color, #00d5ff)" stopOpacity="0.8" />
          </linearGradient>
          <filter id="katana-neon-glow" x="-15%" y="-50%" width="130%" height="200%">
            <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="var(--primary-color, #00d5ff)" floodOpacity="0.75" />
          </filter>
        </defs>

        {/* Swirling Anime Energy & Flame Wisps Around Blade (Pic 5 style) */}
        <path
          d="M 218 83 C 275 56, 330 62, 378 79 C 430 98, 492 52, 560 64 C 618 74, 675 45, 720 34"
          fill="none"
          stroke="url(#anime-flame-wisp)"
          strokeWidth="2.6"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M 235 95 C 295 112, 365 98, 425 84 C 495 68, 555 96, 622 72 C 668 56, 700 48, 722 36"
          fill="none"
          stroke="#fb7185"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.55"
        />
        {/* Floating anime sparks / petal shards */}
        <polygon points="318,52 326,48 322,55" fill="#fb7185" opacity="0.85" />
        <polygon points="484,42 493,37 488,45" fill="var(--primary-color, #00d5ff)" opacity="0.85" />
        <polygon points="614,32 624,28 618,36" fill="#fec87c" opacity="0.85" />

        {/* Large Crisp Display Name Sitting Above the Slender Curved Katana */}
        <text
          x="232"
          y="61"
          fontFamily="var(--font-outfit), Outfit, sans-serif"
          fontWeight="900"
          fontSize={nameFontSize}
          letterSpacing="6"
          fill="url(#anime-name-text)"
          stroke="#070910"
          strokeWidth="4"
          paintOrder="stroke"
        >
          {upperName}
        </text>

        {/* Kashira Pommel Cap */}
        <path
          d="M 14 75 L 26 76 L 26 90 L 14 89 Z"
          fill="#090b12"
          stroke="#e2e8f0"
          strokeWidth="1.5"
        />
        <circle cx="20" cy="82.5" r="1.8" fill="#f472b6" />

        {/* Slender Tsuka Handle (27% of sword length, narrow & graceful like Pic 2 & 4) */}
        <path
          d="M 26 76 Q 110 83 194 81 L 194 94 Q 110 96 26 89 Z"
          fill="#090b12"
          stroke="#e2e8f0"
          strokeWidth="1.5"
        />
        {/* Glowing Neon Diamond Ito Cutouts */}
        {[39, 55, 71, 87, 103, 119, 135, 151, 167, 182].map((cx, i) => {
          const cy = 83 + Math.sin((i / 9) * Math.PI) * 3.8 + i * 0.28;
          return (
            <polygon
              key={cx}
              points={`${cx},${cy - 3.8} ${cx + 5},${cy} ${cx},${cy + 3.8} ${cx - 5},${cy}`}
              fill={i % 3 === 0 ? 'var(--primary-color, #00d5ff)' : '#f472b6'}
              opacity="0.92"
            />
          );
        })}

        {/* Sakura Blossom Charm & Flowing Ribbon on Hilt (Pic 2 detail) */}
        <g transform="translate(56, 76)">
          <path d="M 0 0 Q 26 -14 54 -6" fill="none" stroke="#f9a8d4" strokeWidth="1.4" opacity="0.85" />
          <path d="M 0 0 Q 22 -5 44 2" fill="none" stroke="#f472b6" strokeWidth="1.2" opacity="0.7" />
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-5.5"
              rx="2.6"
              ry="4.2"
              fill="#f472b6"
              stroke="#fdf2f8"
              strokeWidth="0.7"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="2" fill="#fef08a" />
        </g>

        {/* Thin Flat Anime Tsuba Guard (Perpendicular to blade tangent) */}
        <g transform="translate(196, 87.5) rotate(3)">
          <rect x="-3" y="-22" width="6" height="44" rx="2" fill="#090b12" stroke="#f8fafc" strokeWidth="1.6" />
          <line x1="0" y1="-17" x2="0" y2="17" stroke="var(--primary-color, #00d5ff)" strokeWidth="1.2" opacity="0.8" />
        </g>

        {/* Habaki Collar */}
        <path
          d="M 199 80.5 L 217 80.8 L 217 95.2 L 199 95 Z"
          fill="#090b12"
          stroke="#fec87c"
          strokeWidth="1.4"
        />

        {/* Razor-Slender Curved Katana Blade (72% of sword, dark spine + glowing wavy hamon edge) */}
        {/* Upper Dark Obsidian Spine (Mune to Hamon) */}
        <path
          d="M 217 80.8 Q 470 94 720 34 L 688 46 Q 468 98 217 87.5 Z"
          fill="#090d16"
          stroke="#f1f5f9"
          strokeWidth="1.35"
        />

        {/* Glowing Wavy Gunome Edge (Hamon to Ha + Razor Kissaki Tip) */}
        <path
          d="M 217 87.5 Q 468 98 688 46 L 720 34 Q 704 51 686 55 Q 468 107 217 95.2 Z"
          fill="url(#anime-blade-edge)"
          filter="url(#katana-neon-glow)"
        />

        {/* Crisp Wavy Hamon Ridge Line */}
        <path
          d="M 222 87 Q 238 83 254 88 T 286 90 T 318 92 T 350 93 T 382 93 T 414 92 T 446 90 T 478 87 T 510 83 T 542 78 T 574 72 T 606 65 T 638 58 T 670 50 L 688 46"
          fill="none"
          stroke="#070910"
          strokeWidth="1.6"
        />
        {/* Sharp Yokote Tip Separator */}
        <line x1="688" y1="42" x2="686" y2="55" stroke="#ffffff" strokeWidth="1.1" opacity="0.85" />
      </svg>
    </h1>
  );
}
