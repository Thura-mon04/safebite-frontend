import { cn } from "@/lib/utils";

export const LeafIcon = ({ className }: { className?: string }) => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={cn("h-5 w-5", className)}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19 4C11 4 6 7 5 14c-.3 2.3 1.2 4 3.5 3.5C15.5 16.5 19 11 19 4Z"
      />
      <path strokeLinecap="round" d="M5 20c2-4 5-6 9-8" />
    </svg>
  );
};
