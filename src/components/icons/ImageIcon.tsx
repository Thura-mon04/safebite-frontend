export const ImageIcon = ({
  className = "h-5 w-5",
}: {
  className?: string;
}) => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
    >
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="8.5" cy="9" r="1.5" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m4 17 4.5-4 3 2.5 2-2 6.5 5.5"
      />
    </svg>
  );
};
