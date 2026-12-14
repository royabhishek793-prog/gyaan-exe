import type { GraphicPatternType } from '../types/editorial';

interface GraphicPatternBandProps {
  pattern: GraphicPatternType;
  primaryHex: string;
  secondaryHex: string;
  className?: string;
}

/**
 * Crisp, lightweight abstract SVG pattern cards directly inspired by
 * experimental Gen-Z colour-paired editorial zine graphics.
 */
export function GraphicPatternBand({
  pattern,
  primaryHex,
  secondaryHex,
  className = 'w-full h-20',
}: GraphicPatternBandProps) {
  return (
    <svg
      viewBox="0 0 360 110"
      preserveAspectRatio="xMidYMid slice"
      className={`block ${className}`}
      aria-hidden="true"
    >
      <rect width="360" height="110" fill={primaryHex} />

      {pattern === 'squiggles' && (
        <path
          d="M -10 88 C 18 14, 58 14, 72 78 C 86 126, 134 114, 146 42 C 158 -6, 206 10, 214 68 C 224 120, 278 106, 294 38 C 310 -8, 344 16, 372 72"
          fill="none"
          stroke={secondaryHex}
          strokeWidth="14"
          strokeLinecap="round"
        />
      )}

      {pattern === 'diagonal-stripes' && (
        <g fill="none" stroke={secondaryHex} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round">
          <path d="M -20 118 L 62 -10 L 42 118 L 138 -10 L 116 118 L 214 -10 L 194 118 L 292 -10 L 270 118 L 368 -10" />
        </g>
      )}

      {pattern === 'zigzag' && (
        <path
          d="M -12 36 L 26 12 L 340 12 L 312 96 L 284 26 L 254 96 L 224 28 L 194 96 L 166 34 L 138 96 L 112 48 L 88 96 L 68 58"
          fill="none"
          stroke={secondaryHex}
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="miter"
        />
      )}

      {pattern === 'globe-loops' && (
        <g fill="none" stroke={secondaryHex} strokeWidth="7.5" strokeLinecap="round">
          <ellipse cx="180" cy="56" rx="195" ry="44" transform="rotate(-8 180 56)" />
          <ellipse cx="170" cy="60" rx="95" ry="120" transform="rotate(14 170 60)" />
          <ellipse cx="220" cy="54" rx="115" ry="130" transform="rotate(-18 220 54)" />
          <path d="M -10 24 Q 180 78 370 14" />
        </g>
      )}

      {pattern === 'doodle-hearts' && (
        <g fill="none" stroke={secondaryHex} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 52 76 C 28 54, 16 32, 34 20 C 48 11, 60 22, 64 32 C 70 20, 88 14, 98 28 C 108 42, 86 64, 52 76 Z" />
          <path d="M 188 92 C 154 66, 140 36, 162 20 C 180 8, 198 22, 204 34 C 214 18, 238 12, 250 30 C 262 48, 232 76, 188 92 Z" />
          <path d="M 316 84 C 292 64, 282 42, 298 28 C 312 16, 326 26, 330 36 C 338 24, 356 20, 366 36" />
          <circle cx="122" cy="86" r="10" />
        </g>
      )}

      {pattern === 'sunburst-rays' && (
        <g fill="none" stroke={secondaryHex} strokeWidth="9" strokeLinecap="round">
          <line x1="-10" y1="120" x2="108" y2="-10" />
          <line x1="28" y1="120" x2="152" y2="-10" />
          <line x1="76" y1="120" x2="188" y2="-10" />
          <line x1="138" y1="120" x2="218" y2="-10" />
          <line x1="196" y1="120" x2="246" y2="-10" />
          <line x1="258" y1="120" x2="278" y2="-10" />
          <line x1="322" y1="120" x2="304" y2="-10" />
          <line x1="370" y1="92" x2="336" y2="-10" />
        </g>
      )}

      {pattern === 'wave-ribbon' && (
        <g fill="none" stroke={secondaryHex} strokeWidth="11" strokeLinecap="round">
          <path d="M -15 86 C 45 86, 86 12, 126 18 C 166 24, 152 94, 114 90 C 76 86, 116 14, 204 22 C 276 28, 272 94, 375 74" />
          <circle cx="298" cy="36" r="14" strokeWidth="7" />
        </g>
      )}

      {pattern === 'coral-zigzag' && (
        <g fill="none" stroke={secondaryHex} strokeWidth="10" strokeLinecap="round" strokeLinejoin="miter">
          <path d="M -8 104 L 22 8 L 58 104 L 96 8 L 134 104 L 172 8 L 210 104 L 248 8 L 286 104 L 324 8 L 368 104" />
        </g>
      )}
    </svg>
  );
}

interface SectionDividerProps {
  variant?: 'squiggle' | 'zigzag' | 'loops';
  strokeColor?: string;
  accentColor?: string;
  className?: string;
}

/**
 * Hand-drawn editorial section separator adding rhythmic zine character
 * between major magazine bands without visual clutter.
 */
export function SectionDivider({
  variant = 'squiggle',
  strokeColor = '#111618',
  accentColor = '#FF8A00',
  className = '',
}: SectionDividerProps) {
  return (
    <div className={`w-full overflow-hidden py-2 ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 28"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-5 sm:h-6"
      >
        {variant === 'squiggle' && (
          <>
            <path
              d="M 0 16 Q 30 4, 60 16 T 120 16 T 180 16 T 240 16 T 300 16 T 360 16 T 420 16 T 480 16 T 540 16 T 600 16 T 660 16 T 720 16 T 780 16 T 840 16 T 900 16 T 960 16 T 1020 16 T 1080 16 T 1140 16 T 1200 16"
              stroke={accentColor}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <line
              x1="0"
              y1="16"
              x2="1200"
              y2="16"
              stroke={strokeColor}
              strokeOpacity="0.16"
              strokeWidth="1.2"
              strokeDasharray="6 8"
            />
          </>
        )}

        {variant === 'zigzag' && (
          <path
            d="M 0 22 L 24 6 L 48 22 L 72 6 L 96 22 L 120 6 L 144 22 L 168 6 L 192 22 L 216 6 L 240 22 L 264 6 L 288 22 L 312 6 L 336 22 L 360 6 L 384 22 L 408 6 L 432 22 L 456 6 L 480 22 L 504 6 L 528 22 L 552 6 L 576 22 L 600 6 L 624 22 L 648 6 L 672 22 L 696 6 L 720 22 L 744 6 L 768 22 L 792 6 L 816 22 L 840 6 L 864 22 L 888 6 L 912 22 L 936 6 L 960 22 L 984 6 L 1008 22 L 1032 6 L 1056 22 L 1080 6 L 1104 22 L 1128 6 L 1152 22 L 1176 6 L 1200 22"
            stroke={accentColor}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {variant === 'loops' && (
          <>
            <path
              d="M 0 18 C 80 18, 110 4, 150 4 C 190 4, 180 24, 220 24 C 260 24, 300 10, 410 14 C 520 18, 560 4, 600 4 C 640 4, 630 24, 670 24 C 710 24, 760 12, 870 14 C 980 16, 1020 4, 1060 4 C 1100 4, 1090 24, 1130 24 C 1160 24, 1185 16, 1200 16"
              stroke={accentColor}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>
    </div>
  );
}

/**
 * Playful hand-drawn organic stroke sitting beneath focal words in headlines.
 */
export function HeadlineUnderline({
  color = '#E9E900',
  className = 'w-full h-3.5',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 18"
      fill="none"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M 3 13 C 42 5, 92 4, 134 10 C 176 15, 208 6, 237 9"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Small organic zine doodle star/asterisk for editorial callouts.
 */
export function DoodleSpark({
  color = '#FF8A00',
  className = 'w-6 h-6',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M 18 3 L 20.5 14.5 L 32 12 L 22.5 19.5 L 30 30 L 18.5 23 L 11 32.5 L 13.5 20.5 L 3.5 17 L 14.5 14 Z"
        fill={color}
      />
    </svg>
  );
}
