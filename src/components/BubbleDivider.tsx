import React from 'react'

interface BubbleDividerProps {
  /** Background color of the section directly below the hero */
  fill?: string
  /** Optional subtle secondary foam layer color */
  secondaryFill?: string
  className?: string
}

/**
 * Signature Soap-Bubble / Scalloped Cloud Hero Transition.
 * Uses a 1920-wide viewBox with generous top headroom (`cy - r >= 28`),
 * `overflow="visible"`, and proportional scaling (`min-h-[88px] sm:h-auto`)
 * so every foam circle remains 100% round and never clips flat at the top
 * on mobile, laptop (1440px), or full-HD/ultrawide monitors (1920px+).
 */
export const BubbleDivider: React.FC<BubbleDividerProps> = ({
  fill = '#FDF9F6',
  secondaryFill = 'rgba(253, 249, 246, 0.58)',
  className = '',
}) => {
  return (
    <div
      className={`relative w-full overflow-x-clip leading-none pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Floating translucent pearl-soap bubbles rising freely above the scalloped foam edge */}
      <div className="absolute inset-x-0 bottom-8 sm:bottom-12 h-32 sm:h-40 pointer-events-none">
        <span className="bubble-orb bubble-float-slow left-[6%] bottom-10 w-5 h-5 sm:w-8 sm:h-8" />
        <span className="bubble-orb bubble-float-med left-[15%] bottom-20 w-3.5 h-3.5 sm:w-4 sm:h-4" />
        <span className="bubble-orb bubble-float-fast left-[24%] bottom-8 w-7 h-7 sm:w-10 sm:h-10" />
        <span className="hidden sm:block bubble-orb bubble-float-slow left-[36%] bottom-16 w-5 h-5" />
        <span className="bubble-orb bubble-float-med left-[48%] bottom-12 w-6 h-6 sm:w-9 sm:h-9" />
        <span className="hidden sm:block bubble-orb bubble-float-fast left-[60%] bottom-20 w-5 h-5" />
        <span className="bubble-orb bubble-float-slow left-[71%] bottom-10 w-8 h-8 sm:w-11 sm:h-11" />
        <span className="bubble-orb bubble-float-med left-[83%] bottom-18 w-4 h-4 sm:w-6 sm:h-6" />
        <span className="bubble-orb bubble-float-fast left-[91%] bottom-9 w-6 h-6 sm:w-9 sm:h-9" />
      </div>

      {/* Layered organic soap-bubble scalloped SVG edge — full top clearance on every viewport */}
      <svg
        viewBox="0 0 1920 185"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMax slice"
        overflow="visible"
        className="relative block w-full h-[90px] sm:h-auto sm:min-h-[115px] overflow-visible"
      >
        {/* Back translucent foam layer (top-most circle peak at y = 36, safely below y = 0) */}
        <g fill={secondaryFill}>
          <circle cx="20" cy="118" r="60" />
          <circle cx="122" cy="108" r="56" />
          <circle cx="228" cy="118" r="64" />
          <circle cx="338" cy="102" r="58" />
          <circle cx="448" cy="120" r="62" />
          <circle cx="556" cy="98" r="58" />
          <circle cx="668" cy="116" r="66" />
          <circle cx="782" cy="102" r="58" />
          <circle cx="892" cy="118" r="64" />
          <circle cx="1004" cy="96" r="58" />
          <circle cx="1116" cy="116" r="66" />
          <circle cx="1228" cy="100" r="58" />
          <circle cx="1338" cy="118" r="64" />
          <circle cx="1450" cy="102" r="58" />
          <circle cx="1562" cy="116" r="64" />
          <circle cx="1674" cy="100" r="58" />
          <circle cx="1784" cy="118" r="64" />
          <circle cx="1896" cy="106" r="60" />
          <rect x="0" y="122" width="1920" height="65" />
        </g>

        {/* Mid soft champagne-tinted bubble rim highlight */}
        <g fill="rgba(232, 228, 217, 0.56)">
          <circle cx="72" cy="134" r="52" />
          <circle cx="282" cy="130" r="50" />
          <circle cx="502" cy="128" r="52" />
          <circle cx="724" cy="132" r="54" />
          <circle cx="948" cy="128" r="52" />
          <circle cx="1172" cy="132" r="54" />
          <circle cx="1394" cy="130" r="52" />
          <circle cx="1618" cy="130" r="52" />
          <circle cx="1840" cy="132" r="52" />
        </g>

        {/* Foreground crisp ivory bubble-cloud edge seamlessly meeting the next section */}
        <g fill={fill}>
          <circle cx="8" cy="156" r="56" />
          <circle cx="102" cy="150" r="50" />
          <circle cx="192" cy="158" r="58" />
          <circle cx="286" cy="146" r="48" />
          <circle cx="378" cy="154" r="56" />
          <circle cx="476" cy="146" r="50" />
          <circle cx="572" cy="156" r="58" />
          <circle cx="670" cy="144" r="48" />
          <circle cx="764" cy="154" r="58" />
          <circle cx="862" cy="146" r="50" />
          <circle cx="958" cy="158" r="58" />
          <circle cx="1056" cy="146" r="48" />
          <circle cx="1150" cy="154" r="56" />
          <circle cx="1248" cy="146" r="50" />
          <circle cx="1344" cy="156" r="58" />
          <circle cx="1442" cy="146" r="50" />
          <circle cx="1538" cy="154" r="56" />
          <circle cx="1636" cy="146" r="50" />
          <circle cx="1732" cy="156" r="58" />
          <circle cx="1828" cy="148" r="52" />
          <circle cx="1918" cy="156" r="56" />
          <rect x="0" y="152" width="1920" height="35" />
        </g>
      </svg>
    </div>
  )
}
