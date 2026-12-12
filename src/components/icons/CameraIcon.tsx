export const CameraIcon = ({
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
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.2l1-1.7a1.5 1.5 0 0 1 1.3-.8h4a1.5 1.5 0 0 1 1.3.8l1 1.7h1.2A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5z"
      />
      <circle cx="12" cy="12.5" r="3.5" />
    </svg>
  );
};
