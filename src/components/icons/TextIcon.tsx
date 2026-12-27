export const TextIcon = ({ className = "h-5 w-5" }: { className?: string }) => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      className={className}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 4h12M6 8h12M6 12h8M6 16h10M6 20h6" />
    </svg>
  );
};
