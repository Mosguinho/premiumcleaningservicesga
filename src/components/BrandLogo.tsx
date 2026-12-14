import React from 'react'

interface CrownMarkProps {
  className?: string
  color?: string
}

/**
 * Pixel-faithful vector recreation of the official Premium Cleaning Services
 * geometric crown with center 4-point sparkle and tapered base bar.
 */
export const CrownMark: React.FC<CrownMarkProps> = ({
  className = 'w-12 h-8',
  color = 'currentColor',
}) => (
  <svg
    viewBox="0 0 120 82"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Center kite / diamond crown peak */}
    <path
      d="M60 7 L40 33 L50 57 L70 57 L80 33 Z"
      stroke={color}
      strokeWidth="4.8"
      strokeLinejoin="miter"
    />
    {/* 4-pointed sparkle inside center diamond */}
    <path
      d="M60 21 Q61.6 30.8 69.8 32.5 Q61.6 34.2 60 44 Q58.4 34.2 50.2 32.5 Q58.4 30.8 60 21 Z"
      fill={color}
    />
    {/* Outer crown silhouette (left slant -> bottom rail -> right slant) */}
    <path
      d="M11 33 L26 62 L94 62 L109 33"
      stroke={color}
      strokeWidth="4.8"
      strokeLinejoin="miter"
      strokeLinecap="square"
    />
    {/* Left geometric fold */}
    <path
      d="M11 33 L34 33 L41 47 L25 47"
      stroke={color}
      strokeWidth="4.8"
      strokeLinejoin="miter"
      strokeLinecap="square"
    />
    {/* Right geometric fold (mirrored) */}
    <path
      d="M109 33 L86 33 L79 47 L95 47"
      stroke={color}
      strokeWidth="4.8"
      strokeLinejoin="miter"
      strokeLinecap="square"
    />
    {/* Solid tapered base bar below negative-space gap */}
    <polygon points="28,69 92,69 89,75.5 31,75.5" fill={color} />
  </svg>
)

interface HorizontalLogoProps {
  className?: string
  tone?: 'light' | 'dark' | 'gold'
}

/**
 * Official Horizontal Brand Lockup (crown on left, PREMIUM over right-aligned CLEANING SERVICES).
 */
export const HorizontalLogo: React.FC<HorizontalLogoProps> = ({
  className = '',
  tone = 'dark',
}) => {
  const iconColor =
    tone === 'light' ? '#FFFFFF' : tone === 'gold' ? '#C39E6A' : '#C39E6A'
  const textColor =
    tone === 'light'
      ? 'text-white'
      : tone === 'gold'
        ? 'text-gold'
        : 'text-espresso'
  const subColor =
    tone === 'light'
      ? 'text-white/90'
      : tone === 'gold'
        ? 'text-gold/90'
        : 'text-espresso-muted'

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <CrownMark className="w-10 h-7 sm:w-12 sm:h-8 shrink-0" color={iconColor} />
      <div className="flex flex-col leading-none">
        <span
          className={`font-brand text-[1.15rem] sm:text-[1.45rem] tracking-[0.26em] font-medium ${textColor}`}
        >
          PREMIUM
        </span>
        <span
          className={`font-sans text-[0.55rem] sm:text-[0.64rem] tracking-[0.24em] font-medium uppercase self-end mt-1 ${subColor}`}
        >
          CLEANING SERVICES
        </span>
      </div>
    </div>
  )
}

interface CircularSealProps {
  className?: string
  variant?: 'gold' | 'inverted'
  idPrefix?: string
}

/**
 * Official Circular Seal Badge (Instagram profile emblem & Customer Review seal).
 */
export const CircularSeal: React.FC<CircularSealProps> = ({
  className = 'w-24 h-24',
  variant = 'gold',
  idPrefix = 'pcs-seal',
}) => {
  const bg = variant === 'gold' ? '#C39E6A' : '#FFFFFF'
  const fg = variant === 'gold' ? '#FFFFFF' : '#C39E6A'

  return (
    <svg
      viewBox="0 0 220 220"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Premium Cleaning Services official seal"
    >
      <defs>
        <path
          id={`${idPrefix}-top`}
          d="M 30,110 A 80,80 0 1,1 190,110"
          fill="none"
        />
        <path
          id={`${idPrefix}-bottom`}
          d="M 24,112 A 86,86 0 0,0 196,112"
          fill="none"
        />
      </defs>

      <circle cx="110" cy="110" r="106" fill={bg} />

      {/* Top curved brand text */}
      <text
        fill={fg}
        fontSize="13.5"
        fontFamily="'Cinzel', 'Cormorant Garamond', Georgia, serif"
        letterSpacing="2.3"
        fontWeight="500"
      >
        <textPath href={`#${idPrefix}-top`} startOffset="50%" textAnchor="middle">
          PREMIUM CLEANING SERVICES
        </textPath>
      </text>

      {/* Bottom curved brand text */}
      <text
        fill={fg}
        fontSize="13.5"
        fontFamily="'Cinzel', 'Cormorant Garamond', Georgia, serif"
        letterSpacing="2.2"
        fontWeight="500"
      >
        <textPath
          href={`#${idPrefix}-bottom`}
          startOffset="50%"
          textAnchor="middle"
        >
          PREMIUM CLEANING SERVICES
        </textPath>
      </text>

      {/* Left & Right 4-point sparkle stars */}
      <path
        d="M25 103 Q26 109 32 110 Q26 111 25 117 Q24 111 18 110 Q24 109 25 103 Z"
        fill={fg}
      />
      <path
        d="M195 103 Q196 109 202 110 Q196 111 195 117 Q194 111 188 110 Q194 109 195 103 Z"
        fill={fg}
      />

      {/* Centered Crown Mark */}
      <g transform="translate(56, 72) scale(0.9)">
        <path
          d="M60 7 L40 33 L50 57 L70 57 L80 33 Z"
          fill="none"
          stroke={fg}
          strokeWidth="5"
          strokeLinejoin="miter"
        />
        <path
          d="M60 21 Q61.6 30.8 69.8 32.5 Q61.6 34.2 60 44 Q58.4 34.2 50.2 32.5 Q58.4 30.8 60 21 Z"
          fill={fg}
        />
        <path
          d="M11 33 L26 62 L94 62 L109 33"
          fill="none"
          stroke={fg}
          strokeWidth="5"
          strokeLinejoin="miter"
          strokeLinecap="square"
        />
        <path
          d="M11 33 L34 33 L41 47 L25 47"
          fill="none"
          stroke={fg}
          strokeWidth="5"
          strokeLinejoin="miter"
          strokeLinecap="square"
        />
        <path
          d="M109 33 L86 33 L79 47 L95 47"
          fill="none"
          stroke={fg}
          strokeWidth="5"
          strokeLinejoin="miter"
          strokeLinecap="square"
        />
        <polygon points="28,69 92,69 89,75.5 31,75.5" fill={fg} />
      </g>
    </svg>
  )
}
