export const PaperGrain = () => {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 h-full w-full opacity-[0.35] mix-blend-multiply"
    >
      <filter id="sb-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.9"
          numOctaves="2"
          stitchTiles="stitch"
        />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 0.149
                  0 0 0 0 0.2
                  0 0 0 0 0.173
                  0 0 0 0.05 0"
        />
      </filter>
      <rect width="100%" height="100%" filter="url(#sb-grain)" />
    </svg>
  );
}
