/**
 * Decorative jewellery motifs used as faint watermarks.
 * Drawn as line art so they inherit `currentColor` and stay crisp at any size.
 */

/** Chain necklace: a beaded strand with a small diamond pendant. */
export function ChainNecklace({ className = 'h-10 w-10', strokeWidth = 1.5 }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {/* chain strand – capsule "links" */}
      <path
        d="M9 5c0 19 9 34 23 34s23-15 23-34"
        strokeDasharray="3 3.2"
        strokeWidth={strokeWidth * 1.9}
      />
      {/* jump ring + pendant */}
      <circle cx="32" cy="36.5" r="2.4" />
      <path d="M32 40.8l6.4 8.6L32 58.2l-6.4-8.8 6.4-8.6z" />
      <path d="M27.2 47.6h9.6" />
      <path d="M32 40.8v17.4" />
    </svg>
  )
}

/** Fancy kada: chunky band with carved beads and tiny diamond studs. */
export function Kada({ className = 'h-10 w-10', strokeWidth = 1.5 }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {/* thick band */}
      <circle cx="32" cy="32" r="21" strokeWidth={strokeWidth * 4} />
      {/* carved bead work on the band */}
      <circle
        cx="32"
        cy="32"
        r="21"
        strokeDasharray="1.6 3.4"
        strokeWidth={strokeWidth * 6.2}
      />
      {/* inner comfort-fit edge */}
      <circle cx="32" cy="32" r="14.5" strokeWidth={strokeWidth * 0.9} />
      {/* diamond studs */}
      <path d="M32 2.8l2.4 3.1L32 9l-2.4-3.1L32 2.8z" fill="currentColor" stroke="none" />
      <path d="M32 55l2.4 3.1L32 61.2 29.6 58.1 32 55z" fill="currentColor" stroke="none" />
      <path d="M3.6 32L6.7 29.6 9.8 32l-3.1 2.4L3.6 32z" fill="currentColor" stroke="none" />
      <path d="M54.2 32l3.1-2.4 3.1 2.4-3.1 2.4L54.2 32z" fill="currentColor" stroke="none" />
    </svg>
  )
}

/** Pair of jhumka earrings: hook, stud, domed bell and dangling beads. */
export function Earrings({ className = 'h-10 w-10', strokeWidth = 1.5 }) {
  const one = (
    <>
      <path d="M13 8a5 5 0 1 1 10 0" />
      <circle cx="18" cy="16" r="1.8" />
      <path d="M7 20h22" />
      <path d="M7 20a11 11 0 0 0 22 0" />
      <path d="M10 32v2" />
      <path d="M14 34v2" />
      <path d="M18 35v2" />
      <path d="M22 34v2" />
      <path d="M26 32v2" />
      <circle cx="10" cy="36" r="1.5" />
      <circle cx="14" cy="38" r="1.5" />
      <circle cx="18" cy="39" r="1.5" />
      <circle cx="22" cy="38" r="1.5" />
      <circle cx="26" cy="36" r="1.5" />
    </>
  )
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <g>{one}</g>
      <g transform="translate(28,0)">{one}</g>
    </svg>
  )
}
