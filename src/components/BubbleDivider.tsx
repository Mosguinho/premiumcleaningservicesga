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
 * Uses proportional SVG aspect slicing (`xMidYMax slice`) so circles remain
 * truly circular on both Mobile and Desktop, while floating pearl-champagne
 * soap bubbles rise freely above the seam without vertical clipping.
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
      <div className="absolute inset-x-0 bottom-6 sm:bottom-10 h-32 sm:h-40 pointer-events-none">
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

      {/* Layered organic soap-bubble scalloped SVG edge with proportional circles */}
      <svg
        viewBox="0 0 1440 165"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMax slice"
        className="relative block w-full h-[84px] sm:h-[116px] lg:h-[140px]"
      >
        {/* Back translucent foam layer (depth & softness) */}
        <g fill={secondaryFill}>
          <circle cx="35" cy="118" r="64" />
          <circle cx="130" cy="108" r="54" />
          <circle cx="222" cy="118" r="70" />
          <circle cx="330" cy="102" r="56" />
          <circle cx="430" cy="120" r="66" />
          <circle cx="536" cy="96" r="60" />
          <circle cx="645" cy="116" r="72" />
          <circle cx="760" cy="102" r="58" />
          <circle cx="868" cy="118" r="68" />
          <circle cx="978" cy="98" r="56" />
          <circle cx="1085" cy="116" r="70" />
          <circle cx="1198" cy="100" r="60" />
          <circle cx="1305" cy="118" r="68" />
          <circle cx="1410" cy="106" r="62" />
          <rect x="0" y="116" width="1440" height="50" />
        </g>

        {/* Mid soft champagne-tinted bubble rim highlight */}
        <g fill="rgba(232, 228, 217, 0.56)">
          <circle cx="82" cy="128" r="54" />
          <circle cx="278" cy="124" r="52" />
          <circle cx="485" cy="122" r="54" />
          <circle cx="705" cy="124" r="56" />
          <circle cx="925" cy="120" r="54" />
          <circle cx="1142" cy="124" r="56" />
          <circle cx="1356" cy="126" r="54" />
        </g>

        {/* Foreground crisp ivory bubble-cloud edge seamlessly meeting the next section */}
        <g fill={fill}>
          <circle cx="10" cy="144" r="58" />
          <circle cx="96" cy="138" r="52" />
          <circle cx="178" cy="146" r="60" />
          <circle cx="268" cy="134" r="48" />
          <circle cx="352" cy="142" r="58" />
          <circle cx="448" cy="132" r="52" />
          <circle cx="542" cy="144" r="62" />
          <circle cx="638" cy="130" r="48" />
          <circle cx="728" cy="142" r="60" />
          <circle cx="824" cy="132" r="52" />
          <circle cx="918" cy="146" r="62" />
          <circle cx="1014" cy="132" r="50" />
          <circle cx="1104" cy="142" r="58" />
          <circle cx="1198" cy="134" r="52" />
          <circle cx="1290" cy="144" r="60" />
          <circle cx="1384" cy="134" r="54" />
          <circle cx="1448" cy="146" r="56" />
          <rect x="0" y="138" width="1440" height="30" />
        </g>
      </svg>
    </div>
  )
}
