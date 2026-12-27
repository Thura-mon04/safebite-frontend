export const FoodIcon = ({ className = "h-5 w-5" }: { className?: string }) => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      className={className}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 14c0-4 3.5-7 8-7s8 3 8 7" />
      <path strokeLinecap="round" d="M4 14h16M6 17h12M8 20h8" />
      <path d="M12 7c-1.5-2.5-.2-4.1 1.4-4.8.9 1.8.3 3.6-1.4 4.8Z" />
    </svg>
  );
};
