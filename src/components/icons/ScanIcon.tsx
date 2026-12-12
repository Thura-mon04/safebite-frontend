export const ScanIcon = ({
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
      strokeWidth="2"
      className={className}
    >
      {/* Rounded scan corners frame the label. */}
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"
      />
      {/* Label barcode inside the frame. */}
      <path
        strokeLinecap="round"
        strokeWidth="2"
        d="M8.2 8.5v7M11.4 8.5v4.5M14.6 8.5v7M17.8 8.5v4.5"
      />
    </svg>
  );
};
