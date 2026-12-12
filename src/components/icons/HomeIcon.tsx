export const HomeIcon = ({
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
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m3.5 10.5 8.5-7 8.5 7" />
      <path d="M5.5 9v10.5h13V9" />
      <path d="M9.5 19.5v-5h5v5" />
    </svg>
  );
};
