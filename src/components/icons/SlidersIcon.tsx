interface SlidersIconProps {
  className?: string;
}

export const SlidersIcon = ({
  className = "h-5 w-5",
}: SlidersIconProps) => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4 7.5h10M18 7.5h2" />
      <circle cx="16" cy="7.5" r="2" />
      <path d="M4 16.5h4M12 16.5h8" />
      <circle cx="10" cy="16.5" r="2" />
    </svg>
  );
};
