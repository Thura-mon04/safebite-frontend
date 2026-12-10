export const HeroIllustration = () => {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex h-[180px] w-[180px] items-center justify-center sm:h-[200px] sm:w-[200px]"
    >
      {/* Outer ring */}
      <span className="absolute inset-0 rounded-pill border border-border" />
      {/* Soft disk */}
      <span className="absolute inset-3 rounded-pill bg-soft-green" />

      <svg
        viewBox="0 0 160 160"
        className="relative h-[150px] w-[150px] sm:h-[164px] sm:w-[164px]"
      >
        {/* Shadow puddle */}
        <ellipse
          cx="80"
          cy="134"
          rx="42"
          ry="6"
          fill="#26332C"
          opacity="0.06"
        />

        {/* Apple body */}
        <path
          fill="#287A55"
          d="M80 48c-12-10-30-6-40 8-14 20-6 60 14 72 8 5 17-1 26-1s18 6 26 1c20-12 28-52 14-72-10-14-28-18-40-8Z"
        />
        {/* Leaf */}
        <path fill="#287A55" d="M78 46c0-14 9-22 24-23-1 14-10 22-24 23Z" />
        {/* Highlight sliver */}
        <path
          d="M58 70c-4 10-5 22-2 32"
          stroke="#EAF5EE"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          opacity="0.65"
        />

        {/* Scan frame — outside the apple, as if framing it */}
        <g
          fill="none"
          stroke="#26332C"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
        >
          <path d="M34 60V44h16" />
          <path d="M110 44h16v16" />
          <path d="M126 100v16h-16" />
          <path d="M50 116H34v-16" />
        </g>

        {/* Scan line — static, reduced-motion safe */}
        <line
          x1="34"
          y1="80"
          x2="126"
          y2="80"
          stroke="#287A55"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.35"
        />
      </svg>
    </div>
  );
}
